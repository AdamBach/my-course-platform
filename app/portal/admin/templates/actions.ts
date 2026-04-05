"use server";

import { redirect } from "next/navigation";
import { db } from "@/src/lib/db";

export type TemplateFormState = { error: string } | null;

export async function createTemplate(
  _prev: TemplateFormState,
  formData: FormData
): Promise<TemplateFormState> {
  const slug = (formData.get("slug") as string)?.trim().toLowerCase();
  const name = (formData.get("name") as string)?.trim();
  const channel = (formData.get("channel") as string) ?? "email";
  const triggerEvent = (formData.get("triggerEvent") as string)?.trim();
  const subject = (formData.get("subject") as string)?.trim();
  const html = (formData.get("html") as string)?.trim();
  const delayDays = parseInt(formData.get("delayDays") as string, 10) || 0;
  const active = formData.get("active") === "true";

  if (!slug || !name || !triggerEvent || !subject || !html) {
    return { error: "All fields are required." };
  }
  if (!/^[a-z0-9-]+$/.test(slug)) {
    return { error: "Slug may only contain lowercase letters, numbers, and hyphens." };
  }

  const existing = await db.emailTemplate.findUnique({ where: { slug } });
  if (existing) return { error: `Slug "${slug}" is already in use.` };

  await db.emailTemplate.create({
    data: { slug, name, channel, triggerEvent, subject, html, delayDays, active },
  });

  redirect("/portal/admin/templates");
}

export async function updateTemplate(
  id: string,
  _prev: TemplateFormState,
  formData: FormData
): Promise<TemplateFormState> {
  const name = (formData.get("name") as string)?.trim();
  const channel = (formData.get("channel") as string) ?? "email";
  const triggerEvent = (formData.get("triggerEvent") as string)?.trim();
  const subject = (formData.get("subject") as string)?.trim();
  const html = (formData.get("html") as string)?.trim();
  const delayDays = parseInt(formData.get("delayDays") as string, 10) || 0;
  const active = formData.get("active") === "true";

  if (!name || !triggerEvent || !subject || !html) {
    return { error: "All fields are required." };
  }

  await db.emailTemplate.update({
    where: { id },
    data: { name, channel, triggerEvent, subject, html, delayDays, active },
  });

  redirect("/portal/admin/templates");
}
