import { db } from "@/src/lib/db";

export default async function AdminDashboardPage() {
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

  const [
    totalUsers,
    totalLessons,
    recentSignups,
    modules,
    allProgress,
    activeUserIds,
  ] = await Promise.all([
    db.user.count(),
    db.lesson.count(),
    db.user.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { id: true, name: true, email: true, createdAt: true },
    }),
    db.module.findMany({
      orderBy: { order: "asc" },
      include: { lessons: { select: { id: true } } },
    }),
    db.lessonProgress.findMany({
      where: { status: "completed" },
      select: { userId: true, lessonId: true },
    }),
    // Active = any behavior event in last 7 days
    db.behaviorEvent.findMany({
      where: { createdAt: { gte: sevenDaysAgo } },
      select: { userId: true },
      distinct: ["userId"],
    }),
  ]);

  const totalCompleted = allProgress.length;
  const activeUsers = activeUserIds.length;

  // Per-user completion rate then averaged
  const completedByUser = new Map<string, number>();
  for (const p of allProgress) {
    completedByUser.set(p.userId, (completedByUser.get(p.userId) ?? 0) + 1);
  }
  const avgCompletion =
    totalUsers === 0 || totalLessons === 0
      ? 0
      : Array.from(completedByUser.values()).reduce(
          (sum, n) => sum + n / totalLessons,
          0
        ) / totalUsers;

  // Per-module completion: completed / (lessons × users) as a percentage
  const completedLessonIds = new Set(allProgress.map((p) => p.lessonId));
  const moduleStats = modules.map((mod) => {
    const lessonIds = new Set(mod.lessons.map((l) => l.id));
    const completed = allProgress.filter((p) => lessonIds.has(p.lessonId)).length;
    const possible = mod.lessons.length * totalUsers;
    const pct = possible === 0 ? 0 : Math.round((completed / possible) * 100);
    return { title: mod.title, pct, completed, possible };
  });

  void completedLessonIds; // unused after moduleStats — silence TS

  return (
    <div className="space-y-10">
      <h1 className="text-2xl font-bold text-white">Dashboard</h1>

      {/* ── KPI cards ────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: "Total users", value: totalUsers },
          {
            label: "Active (7d)",
            value: activeUsers,
            sub: totalUsers
              ? `${Math.round((activeUsers / totalUsers) * 100)}% of users`
              : null,
          },
          {
            label: "Avg completion",
            value: `${Math.round(avgCompletion * 100)}%`,
          },
          { label: "Lessons completed", value: totalCompleted },
        ].map((card) => (
          <div
            key={card.label}
            className="rounded-xl border border-slate-700 bg-slate-800 p-5"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              {card.label}
            </p>
            <p className="mt-2 text-3xl font-bold text-white">{card.value}</p>
            {card.sub && (
              <p className="mt-1 text-xs text-slate-500">{card.sub}</p>
            )}
          </div>
        ))}
      </div>

      {/* ── Bottom row ───────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

        {/* Completion by module */}
        <div className="rounded-xl border border-slate-700 bg-slate-800 p-6">
          <h2 className="mb-5 text-sm font-semibold text-white">
            Completion by module
          </h2>
          <div className="space-y-4">
            {moduleStats.map((mod) => (
              <div key={mod.title}>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="text-slate-300">{mod.title}</span>
                  <span className="tabular-nums text-slate-500">
                    {mod.pct}%
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-700">
                  <div
                    className="h-full rounded-full bg-indigo-500 transition-all"
                    style={{ width: `${mod.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent signups */}
        <div className="rounded-xl border border-slate-700 bg-slate-800 p-6">
          <h2 className="mb-5 text-sm font-semibold text-white">
            Recent signups
          </h2>
          <ul className="space-y-3">
            {recentSignups.map((u) => (
              <li
                key={u.id}
                className="flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-white">
                    {u.name}
                  </p>
                  <p className="truncate text-xs text-slate-400">{u.email}</p>
                </div>
                <time
                  dateTime={u.createdAt.toISOString()}
                  className="shrink-0 text-xs tabular-nums text-slate-500"
                >
                  {u.createdAt.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </time>
              </li>
            ))}
            {recentSignups.length === 0 && (
              <p className="text-sm text-slate-500">No signups yet.</p>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
