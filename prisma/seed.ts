import "dotenv/config";
import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient } from "../src/generated/prisma";

const adapter = new PrismaNeon({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  // ─── Modules & lessons (idempotent) ───────────────────────────────────────

  const module1 = await prisma.module.upsert({
    where: { order: 1 },
    update: {},
    create: {
      title: "Introduction to the Course",
      description:
        "Get familiar with the course structure, goals, and what you will learn throughout the program.",
      order: 1,
      lessons: {
        create: [
          {
            title: "Welcome & Course Overview",
            subtitle: "What to expect and how to get the most out of this course",
            content:
              "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
            readTime: 5,
            order: 1,
          },
          {
            title: "Setting Up Your Environment",
            subtitle: "Install and configure the tools you need to follow along",
            content:
              "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
            readTime: 8,
            order: 2,
          },
        ],
      },
    },
  });

  const module2 = await prisma.module.upsert({
    where: { order: 2 },
    update: {},
    create: {
      title: "Core Concepts",
      description:
        "Dive into the fundamental concepts that underpin everything else in the course.",
      order: 2,
      lessons: {
        create: [
          {
            title: "Understanding the Basics",
            subtitle: "A solid foundation before we go deeper",
            content:
              "Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Vestibulum tortor quam, feugiat vitae, ultricies eget, tempor sit amet, ante. Donec eu libero sit amet quam egestas semper.",
            readTime: 10,
            order: 3,
          },
          {
            title: "Putting It All Together",
            subtitle: "Apply what you've learned in a practical exercise",
            content:
              "Aenean ultricies mi vitae est. Mauris placerat eleifend leo. Quisque sit amet est et sapien ullamcorper pharetra. Vestibulum erat wisi, condimentum sed, commodo vitae, ornare sit amet, wisi.",
            readTime: 12,
            order: 4,
          },
        ],
      },
    },
  });

  console.log("Seeded modules:", module1.title, "&", module2.title);

  // ─── Nurture email templates ───────────────────────────────────────────────

  const templates = [
    {
      slug: "welcome",
      name: "Welcome to Claude Course",
      channel: "email",
      triggerEvent: "signup",
      delayDays: 0,
      subject: "Welcome to Claude Course, {{firstName}} — here's where to start",
      html: `
<h1>Welcome, {{firstName}}!</h1>
<p>You just joined Claude Course — great decision.</p>
<p>Here's your game plan for the first session:</p>
<ol>
  <li><strong>Read Lesson 1</strong> — it takes about 5 minutes and sets the context for everything else.</li>
  <li><strong>Set up your environment</strong> (Lesson 2) so you can follow along with the code.</li>
  <li>Come back tomorrow for Module 2.</li>
</ol>
<p>The whole course is self-paced, but students who start within 24 hours finish at 3× the rate of those who wait.</p>
<p><a href="{{portalUrl}}">Jump into Lesson 1 →</a></p>
<p>— The Claude Course Team</p>
`.trim(),
    },
    {
      slug: "lesson-nudge",
      name: "Haven't Started Yet",
      channel: "email",
      triggerEvent: "stall_check",
      delayDays: 3,
      subject: "{{firstName}}, Lesson 1 takes 8 minutes — just saying",
      html: `
<h1>Hey {{firstName}},</h1>
<p>You signed up for Claude Course a few days ago but haven't started yet — totally normal, life gets busy.</p>
<p>Just a heads-up: <strong>Lesson 1 is only 8 minutes</strong>. That's it. You can do it during a coffee break.</p>
<p>Once you get through the first lesson the rest feels much more manageable. Momentum is everything early on.</p>
<p><a href="{{portalUrl}}">Start Lesson 1 now →</a></p>
<p>Reply to this email if anything's blocking you — I read every response.</p>
<p>— The Claude Course Team</p>
`.trim(),
    },
    {
      slug: "stall-check",
      name: "Pick Up Where You Left Off",
      channel: "email",
      triggerEvent: "stall_check",
      delayDays: 7,
      subject: "You were on a roll, {{firstName}} — pick up where you left off",
      html: `
<h1>Hey {{firstName}},</h1>
<p>You completed <strong>{{lessonsCompleted}} lessons</strong> — that's real progress.</p>
<p>But you've been quiet for a while, and I don't want you to lose the momentum you built.</p>
<p>Your next lesson is already queued up. It should take under 10 minutes to get back into the flow.</p>
<p><a href="{{portalUrl}}">Continue where I left off →</a></p>
<p>Most students who take a week-long break end up restarting from scratch. Don't let that be you.</p>
<p>— The Claude Course Team</p>
`.trim(),
    },
    {
      slug: "halfway",
      name: "Halfway There",
      channel: "email",
      triggerEvent: "lesson_complete",
      delayDays: 0,
      subject: "{{firstName}}, you're halfway through — here's what's coming next",
      html: `
<h1>Halfway there, {{firstName}}!</h1>
<p>You've completed <strong>{{lessonsCompleted}} lessons</strong>. That puts you in the top half of students who enroll — most people drop off before this point.</p>
<p>Here's a preview of what's waiting for you in the second half:</p>
<ul>
  <li>Building a real API with Claude tool use</li>
  <li>Streaming responses to the UI</li>
  <li>Deploying to production</li>
</ul>
<p>The second half is where everything clicks. You've done the hard part of building the foundation — now it gets fun.</p>
<p><a href="{{portalUrl}}">Keep going →</a></p>
<p>— The Claude Course Team</p>
`.trim(),
    },
    {
      slug: "course-complete",
      name: "Course Complete",
      channel: "email",
      triggerEvent: "lesson_complete",
      delayDays: 0,
      subject: "You built a whole platform, {{firstName}} — here's what to do now",
      html: `
<h1>You did it, {{firstName}}.</h1>
<p>You just finished Claude Course. You went from zero to a fully deployed, AI-powered course platform — that's not a small thing.</p>
<p>Here's what we'd suggest doing next:</p>
<ol>
  <li><strong>Ship something.</strong> Take what you built and adapt it to your own idea. The best way to lock in the knowledge is to use it.</li>
  <li><strong>Share it.</strong> Post what you built. Tag us. Other students learn a lot from seeing real projects.</li>
  <li><strong>Go deeper.</strong> Check out the advanced resources pinned in your portal — multi-agent systems, fine-tuning, evals.</li>
</ol>
<p>We're proud of you. Seriously.</p>
<p><a href="{{portalUrl}}">Visit your portal →</a></p>
<p>— The Claude Course Team</p>
`.trim(),
    },
  ];

  for (const template of templates) {
    await prisma.emailTemplate.upsert({
      where: { slug: template.slug },
      update: template,
      create: template,
    });
  }

  console.log(`Seeded ${templates.length} nurture email templates.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
