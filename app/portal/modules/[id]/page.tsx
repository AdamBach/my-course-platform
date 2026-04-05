import Link from "next/link";
import { notFound } from "next/navigation";
import { getCurrentUser } from "@/src/lib/auth";
import { db } from "@/src/lib/db";

export default async function ModulePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await getCurrentUser();

  const mod = await db.module.findUnique({
    where: { id },
    include: {
      lessons: {
        orderBy: { order: "asc" },
        include: {
          lessonProgress: { where: { userId: user!.id } },
        },
      },
    },
  });

  if (!mod) notFound();

  const total = mod.lessons.length;
  const completed = mod.lessons.filter(
    (l) => l.lessonProgress[0]?.status === "completed"
  ).length;
  const pct = total > 0 ? (completed / total) * 100 : 0;

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      {/* Back */}
      <Link
        href="/portal"
        className="mb-8 inline-flex items-center gap-1.5 text-sm text-slate-400 transition hover:text-white"
      >
        <svg
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Back to portal
      </Link>

      {/* Module header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">{mod.title}</h1>
        <p className="mt-2 text-slate-400">{mod.description}</p>

        <div className="mt-5 rounded-xl border border-slate-700 bg-slate-800 p-4">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-medium text-white">Module progress</span>
            <span className="text-slate-400">
              {completed} of {total} lessons completed
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-700">
            <div
              className="h-full rounded-full bg-indigo-500 transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Lesson list */}
      <ol className="space-y-3">
        {mod.lessons.map((lesson, index) => {
          const isDone = lesson.lessonProgress[0]?.status === "completed";

          return (
            <li key={lesson.id}>
              <Link
                href={`/portal/lessons/${lesson.id}`}
                className="flex items-center gap-4 rounded-xl border border-slate-700 bg-slate-800 px-5 py-4 transition hover:border-indigo-500/60 hover:bg-slate-800/80"
              >
                {/* Index / checkmark */}
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
                    isDone
                      ? "bg-indigo-500 text-white"
                      : "bg-slate-700 text-slate-400"
                  }`}
                >
                  {isDone ? (
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  ) : (
                    index + 1
                  )}
                </div>

                {/* Text */}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-white">
                    {lesson.title}
                  </p>
                  <p className="truncate text-xs text-slate-500">
                    {lesson.subtitle}
                  </p>
                </div>

                {/* Read time */}
                <span className="shrink-0 text-xs text-slate-500">
                  {lesson.readTime} min
                </span>

                {/* Chevron */}
                <svg
                  className="h-4 w-4 shrink-0 text-slate-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
