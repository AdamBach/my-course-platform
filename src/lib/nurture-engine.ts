import { db } from "./db";
import { sendEmail } from "./email";

export type NurtureEvent = "signup" | "lesson_complete" | "stall_check";

/**
 * Replaces {{variable}} placeholders in a template string with the provided values.
 * Unknown variables are left as-is.
 */
export function resolveTemplateVars(
  template: string,
  vars: Record<string, string>
): string {
  return template.replace(/\{\{(\w+)\}\}/g, (match, key) =>
    key in vars ? vars[key] : match
  );
}

/**
 * Builds the variable map for a given user by querying their progress stats.
 */
async function buildVars(userId: string): Promise<Record<string, string>> {
  const user = await db.user.findUnique({
    where: { id: userId },
    include: {
      lessonProgress: {
        where: { status: "completed" },
      },
    },
  });

  if (!user) return {};

  return {
    firstName: user.name.split(" ")[0],
    fullName: user.name,
    email: user.email ?? "",
    lessonsCompleted: String(user.lessonProgress.length),
  };
}

/**
 * Returns true if the user has been sent this template within the given window.
 * Pass Infinity (default) for a one-time all-time dedup.
 */
async function alreadySent(
  userId: string,
  templateSlug: string,
  withinDays = Infinity
): Promise<boolean> {
  const since =
    withinDays === Infinity
      ? undefined
      : new Date(Date.now() - withinDays * 24 * 60 * 60 * 1000);

  const existing = await db.sendLog.findFirst({
    where: {
      userId,
      templateSlug,
      ...(since ? { sentAt: { gte: since } } : {}),
    },
  });
  return existing !== null;
}

/**
 * Sends an email from a template and logs it. Returns false if deduped.
 */
async function sendTemplate(
  userId: string,
  templateSlug: string
): Promise<boolean> {
  if (await alreadySent(userId, templateSlug)) return false;

  const [template, vars] = await Promise.all([
    db.emailTemplate.findUnique({ where: { slug: templateSlug } }),
    buildVars(userId),
  ]);

  if (!template || !template.active) return false;

  const user = await db.user.findUnique({ where: { id: userId } });
  const to = user?.email;
  if (!to) return false;

  const subject = resolveTemplateVars(template.subject, vars);
  const html = resolveTemplateVars(template.html, vars);

  const result = await sendEmail({ to, subject, html });
  if (!result.success) return false;

  await db.sendLog.create({
    data: { userId, templateSlug },
  });

  return true;
}

/**
 * Triggers all active automations for a given event and user.
 * Returns the slugs of templates that were sent.
 */
export async function triggerAutomation(
  event: NurtureEvent,
  userId: string
): Promise<string[]> {
  const templates = await db.emailTemplate.findMany({
    where: { triggerEvent: event, active: true },
  });

  const sent: string[] = [];
  for (const template of templates) {
    const wasSent = await sendTemplate(userId, template.slug);
    if (wasSent) sent.push(template.slug);
  }

  return sent;
}

/**
 * Stall check — finds users who have gone quiet and sends them a nudge.
 *
 * Eligible users must satisfy ALL of:
 *   1. Last behavior event was more than 3 days ago
 *   2. Have not completed every lesson (course not finished)
 *   3. Have not received the stall-check template in the last 7 days
 *
 * Returns the number of emails sent.
 */
export async function runStallCheck(): Promise<number> {
  const STALL_DAYS = 3;
  const COOLDOWN_DAYS = 7;
  const TEMPLATE_SLUG = "stall-check";

  const stalledSince = new Date(Date.now() - STALL_DAYS * 24 * 60 * 60 * 1000);

  const totalLessons = await db.lesson.count();

  const candidates = await db.user.findMany({
    where: {
      email: { not: null },
      behaviorEvents: {
        some: {},
        none: { createdAt: { gt: stalledSince } },
      },
    },
    select: {
      id: true,
      _count: {
        select: {
          lessonProgress: { where: { status: "completed" } },
        },
      },
    },
  });

  const eligible = candidates.filter(
    (u) => u._count.lessonProgress < totalLessons
  );

  let sent = 0;

  for (const user of eligible) {
    const recentlySent = await alreadySent(user.id, TEMPLATE_SLUG, COOLDOWN_DAYS);
    if (recentlySent) continue;

    const vars = await buildVars(user.id);
    const template = await db.emailTemplate.findUnique({
      where: { slug: TEMPLATE_SLUG },
    });
    if (!template || !template.active) break;

    const dbUser = await db.user.findUnique({ where: { id: user.id } });
    if (!dbUser?.email) continue;

    const result = await sendEmail({
      to: dbUser.email,
      subject: resolveTemplateVars(template.subject, vars),
      html: resolveTemplateVars(template.html, vars),
    });

    if (result.success) {
      await db.sendLog.create({ data: { userId: user.id, templateSlug: TEMPLATE_SLUG } });
      sent++;
    }
  }

  return sent;
}
