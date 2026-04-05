"use client";

import { useTransition } from "react";
import Link from "next/link";
import { markLessonComplete } from "./actions";

type Props = {
  lessonId: string;
  isCompleted: boolean;
  nextLessonId: string | null;
};

export default function LessonActions({ lessonId, isCompleted, nextLessonId }: Props) {
  const [pending, startTransition] = useTransition();

  if (isCompleted) {
    return (
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2 rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-2.5 text-sm font-medium text-green-400">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          Completed
        </div>

        {nextLessonId && (
          <Link
            href={`/portal/lessons/${nextLessonId}`}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
          >
            Next Lesson
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        )}
      </div>
    );
  }

  return (
    <button
      disabled={pending}
      onClick={() => startTransition(() => markLessonComplete(lessonId))}
      className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "Saving…" : "Mark as Complete"}
    </button>
  );
}
