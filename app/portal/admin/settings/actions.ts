"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/src/lib/db";

export type SaveState = { ok: true } | { ok: false; error: string } | null;

export async function saveSetting(
  _prev: SaveState,
  formData: FormData
): Promise<SaveState> {
  const key = formData.get("key") as string;
  const value = (formData.get("value") as string) ?? "";

  if (!key) return { ok: false, error: "Missing key." };

  await db.setting.upsert({
    where: { key },
    create: { key, value },
    update: { value },
  });

  revalidatePath("/portal/admin/settings");
  return { ok: true };
}
