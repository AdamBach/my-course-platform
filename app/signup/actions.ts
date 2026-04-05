"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { db } from "@/src/lib/db";
import { getSession } from "@/src/lib/auth";
import { triggerAutomation } from "@/src/lib/nurture-engine";
import { trackEvent } from "@/src/lib/tracking";

export type SignupState = { error: string } | null;

export async function signupAction(
  _prev: SignupState,
  formData: FormData
): Promise<SignupState> {
  const name = (formData.get("name") as string)?.trim();
  const email = (formData.get("email") as string)?.trim().toLowerCase();
  const password = formData.get("password") as string;

  if (!name || !email || !password) {
    return { error: "All fields are required." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Please enter a valid email address." };
  }
  if (password.length < 8) {
    return { error: "Password must be at least 8 characters." };
  }

  const existing = await db.user.findUnique({ where: { email } });
  if (existing) {
    return { error: "An account with this email already exists." };
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await db.user.create({
    data: { name, email, passwordHash, contactMethod: "email" },
  });

  const session = await getSession();
  session.userId = user.id;
  session.role = user.role;
  await session.save();

  trackEvent(user.id, "signup");
  void triggerAutomation("signup", user.id);

  redirect("/portal");
}
