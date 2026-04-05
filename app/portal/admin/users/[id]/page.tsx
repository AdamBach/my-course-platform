import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/src/lib/db";

export default async function AdminUserDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [user, modules, totalLessons] = await Promise.all([
    db.user.findUnique({
      where: { id },
      include: {
        lessonProgress: {
          include: { lesson: { include: { module: true } } },
          orderBy: { lesson: { order: "asc" } },
        },
        behaviorEvents: {
          orderBy: { createdAt: "desc" },
          take: 50,
        },
      },
    }),
    db.module.findMany({
      orderBy: { order: "asc" },
      include: { lessons: { orderBy: { order: "asc" } } },
    }),
    db.lesson.count(),
  ]);

  if (!user) notFound();

  const progressMap = new Map(
    user.lessonProgress.map((p) => [p.lessonId, p])
  );
  const completedCount = user.lessonProgress.filter(
    (p) => p.status === "completed"
  ).length;
  const overallPct =
    totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  const statusBadge: Record<string, string> = {
    completed: "bg-green-500/20 text-green-400",
    in_progress: "bg-yellow-500/20 text-yellow-400",
    not_started: "bg-slate-700 text-slate-500",
  };

  return (
    <div className="space-y-8">
      {/* Back */}
      <Link
        href="/portal/admin/users"
        className="inline-flex items-center gap-1.5 text-sm text-slate-400 transition hover:text-white"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        All users
      </Link>

      {/* Header */}
      <div className="flex items-start justify-between gap-6">
        <div>
          <h1 className="text-2xl font-bold text-white">{user.name}</h1>
          <p className="mt-1 text-sm text-slate-400">{user.email}</p>
          <p className="mt-1 text-xs text-slate-500">
            Joined{" "}
            {user.createdAt.toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
            {user.role === "admin" && (
              <span className="ml-2 rounded bg-indigo-500/20 px-1.5 py-0.5 text-[10px] font-medium text-indigo-400">
                admin
              </span>
            )}
          </p>
        </div>
        <div className="rounded-xl border border-slate-700 bg-slate-800 px-6 py-4 text-center">
          <p className="text-3xl font-bold text-white">{overallPct}%</p>
          <p className="mt-0.5 text-xs text-slate-500">
            {completedCount} of {totalLessons} lessons
          </p>
        </div>
      </div>

      {/* Lesson progress by module */}
      <div className="space-y-4">
        <h2 className="text-base font-semibold text-white">Course progress</h2>
        {modules.map((mod) => {
          const modCompleted = mod.lessons.filter(
            (l) => progressMap.get(l.id)?.status === "completed"
          ).length;
          const modPct =
            mod.lessons.length > 0
              ? Math.round((modCompleted / mod.lessons.length) * 100)
              : 0;

          return (
            <div
              key={mod.id}
              className="overflow-hidden rounded-xl border border-slate-700 bg-slate-800"
            >
              {/* Module header */}
              <div className="flex items-center justify-between gap-4 border-b border-slate-700 px-5 py-3">
                <p className="text-sm font-medium text-white">{mod.title}</p>
                <span className="text-xs tabular-nums text-slate-500">
                  {modCompleted}/{mod.lessons.length} — {modPct}%
                </span>
              </div>

              {/* Lessons */}
              <ul className="divide-y divide-slate-700/50">
                {mod.lessons.map((lesson) => {
                  const progress = progressMap.get(lesson.id);
                  const status = progress?.status ?? "not_started";

                  return (
                    <li
                      key={lesson.id}
                      className="flex items-center justify-between gap-4 px-5 py-3"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm text-slate-200">
                          {lesson.title}
                        </p>
                        {progress?.timeSpent ? (
                          <p className="text-xs text-slate-500">
                            {Math.round(progress.timeSpent / 60)} min spent
                          </p>
                        ) : null}
                      </div>
                      <div className="flex shrink-0 items-center gap-4">
                        {progress?.completedAt && (
                          <span className="text-xs text-slate-500">
                            {progress.completedAt.toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                            })}
                          </span>
                        )}
                        <span
                          className={`rounded px-2 py-0.5 text-[11px] font-medium capitalize ${statusBadge[status] ?? statusBadge.not_started}`}
                        >
                          {status.replace("_", " ")}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Behavior events */}
      <div className="space-y-4">
        <h2 className="text-base font-semibold text-white">
          Recent activity
          <span className="ml-2 text-sm font-normal text-slate-500">
            (last {user.behaviorEvents.length})
          </span>
        </h2>
        <div className="overflow-hidden rounded-xl border border-slate-700">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700 bg-slate-800/60">
                <th className="px-5 py-3 text-left font-medium text-slate-400">Event</th>
                <th className="px-5 py-3 text-left font-medium text-slate-400">Metadata</th>
                <th className="px-5 py-3 text-left font-medium text-slate-400">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {user.behaviorEvents.map((ev) => (
                <tr key={ev.id} className="bg-slate-800/30">
                  <td className="px-5 py-3 font-mono text-xs text-indigo-400">
                    {ev.event}
                  </td>
                  <td className="px-5 py-3 font-mono text-xs text-slate-400">
                    {ev.metadata
                      ? JSON.stringify(ev.metadata)
                      : <span className="text-slate-600">—</span>}
                  </td>
                  <td className="px-5 py-3 tabular-nums text-xs text-slate-500">
                    {ev.createdAt.toLocaleString("en-US", {
                      month: "short",
                      day: "numeric",
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                  </td>
                </tr>
              ))}
              {user.behaviorEvents.length === 0 && (
                <tr>
                  <td
                    colSpan={3}
                    className="px-5 py-8 text-center text-sm text-slate-500"
                  >
                    No events recorded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
