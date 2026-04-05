import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/src/lib/auth";
import { db } from "@/src/lib/db";
import { trackEvent } from "@/src/lib/tracking";

export async function POST(req: NextRequest) {
  // ── Auth ────────────────────────────────────────────────────────────────
  const session = await getSession();
  if (!session.userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // ── Parse body ──────────────────────────────────────────────────────────
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { lessonId, action, seconds } = body as {
    lessonId?: string;
    action?: string;
    seconds?: unknown;
  };

  if (!lessonId || typeof lessonId !== "string") {
    return NextResponse.json({ error: "lessonId is required" }, { status: 400 });
  }
  if (!action || typeof action !== "string") {
    return NextResponse.json({ error: "action is required" }, { status: 400 });
  }

  // Verify the lesson exists once, shared by both actions
  const lesson = await db.lesson.findUnique({ where: { id: lessonId } });
  if (!lesson) {
    return NextResponse.json({ error: "Lesson not found" }, { status: 404 });
  }

  const userId = session.userId;

  // ── action: start ────────────────────────────────────────────────────────
  if (action === "start") {
    await db.lessonProgress.upsert({
      where: { userId_lessonId: { userId, lessonId } },
      create: {
        userId,
        lessonId,
        status: "in_progress",
        startedAt: new Date(),
      },
      update: {
        // Only move forward: don't overwrite "completed" back to "in_progress"
        status: "in_progress",
        startedAt: new Date(),
      },
    });

    return NextResponse.json({ success: true, status: "in_progress" });
  }

  // ── action: complete ─────────────────────────────────────────────────────
  if (action === "complete") {
    const now = new Date();

    await db.lessonProgress.upsert({
      where: { userId_lessonId: { userId, lessonId } },
      create: {
        userId,
        lessonId,
        status: "completed",
        startedAt: now,
        completedAt: now,
      },
      update: {
        status: "completed",
        completedAt: now,
      },
    });

    trackEvent(userId, "lesson_complete", { lessonId, order: lesson.order });

    return NextResponse.json({ success: true, status: "completed" });
  }

  // ── action: heartbeat ───────────────────────────────────────────────────
  if (action === "heartbeat") {
    const delta = typeof seconds === "number" && seconds > 0 ? Math.floor(seconds) : 0;

    if (delta > 0) {
      await db.lessonProgress.upsert({
        where: { userId_lessonId: { userId, lessonId } },
        create: { userId, lessonId, status: "in_progress", timeSpent: delta },
        update: { timeSpent: { increment: delta } },
      });
    }

    return NextResponse.json({ success: true });
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
