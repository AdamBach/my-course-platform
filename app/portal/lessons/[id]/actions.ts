"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/src/lib/db";
import { getSession } from "@/src/lib/auth";

export async function markLessonComplete(lessonId: string) {
  const session = await getSession();
  if (!session.userId) return;

  await db.lessonProgress.upsert({
    where: { userId_lessonId: { userId: session.userId, lessonId } },
    create: {
      userId: session.userId,
      lessonId,
      status: "completed",
      startedAt: new Date(),
      completedAt: new Date(),
    },
    update: {
      status: "completed",
      completedAt: new Date(),
    },
  });

  revalidatePath(`/portal/lessons/${lessonId}`);
  revalidatePath("/portal");
}
