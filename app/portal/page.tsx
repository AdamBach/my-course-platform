import Link from "next/link";
import { getCurrentUser } from "@/src/lib/auth";
import { db } from "@/src/lib/db";

export default async function PortalPage() {
  const user = await getCurrentUser();

  const modules = await db.module.findMany({
    orderBy: { order: "asc" },
    include: {
      lessons: {
        orderBy: { order: "asc" },
        include: {
          lessonProgress: {
            where: { userId: user!.id },
          },
        },
      },
    },
  });

  const totalLessons = modules.reduce((sum, m) => sum + m.lessons.length, 0);
  const completedLessons = modules.reduce(
    (sum, m) =>
      sum +
      m.lessons.filter((l) => l.lessonProgress[0]?.status === "completed")
        .length,
    0
  );
  const overallPct = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      {/* Welcome + overall progress */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white">
          Welcome back, {user!.name.split(" ")[0]}
        </h1>
        <p className="mt-2 text-slate-400">Pick up where you left off.</p>

        <div className="mt-6 rounded-xl border border-slate-700 bg-slate-800 p-5">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-medium text-white">Overall progress</span>
            <span className="text-slate-400">
              {completedLessons} of {totalLessons} lessons completed
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-700">
            <div
              className="h-full rounded-full bg-indigo-500 transition-all"
              style={{ width: `${overallPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Module cards */}
      <div className="space-y-4">
        {modules.map((mod) => {
          const modTotal = mod.lessons.length;
          const modDone = mod.lessons.filter(
            (l) => l.lessonProgress[0]?.status === "completed"
          ).length;
          const modPct = modTotal > 0 ? (modDone / modTotal) * 100 : 0;

          return (
            <Link
              key={mod.id}
              href={`/portal/modules/${mod.id}`}
              className="block rounded-xl border border-slate-700 bg-slate-800 p-6 transition hover:border-indigo-500/60 hover:bg-slate-800/80"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <h2 className="text-base font-semibold text-white">{mod.title}</h2>
                  <p className="mt-1 text-sm text-slate-400">{mod.description}</p>
                </div>
                <span className="shrink-0 rounded-full border border-slate-600 px-3 py-1 text-xs text-slate-400">
                  {modTotal} {modTotal === 1 ? "lesson" : "lessons"}
                </span>
              </div>

              <div className="mt-4">
                <div className="mb-1.5 flex items-center justify-between text-xs text-slate-500">
                  <span>
                    {modDone === 0
                      ? "Not started"
                      : modDone === modTotal
                      ? "Completed"
                      : `${modDone} / ${modTotal} done`}
                  </span>
                  <span>{Math.round(modPct)}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-700">
                  <div
                    className="h-full rounded-full bg-indigo-500 transition-all"
                    style={{ width: `${modPct}%` }}
                  />
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Skills directory link */}
      <div className="mt-8">
        <Link
          href="/portal/skills"
          className="flex items-center justify-between rounded-xl border border-slate-700 bg-slate-800/50 px-6 py-4 transition hover:border-indigo-500/60 hover:bg-slate-800"
        >
          <div>
            <p className="text-sm font-semibold text-white">Skills Directory</p>
            <p className="text-xs text-slate-400">Browse all skills covered in this course</p>
          </div>
          <svg
            className="h-4 w-4 shrink-0 text-slate-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
