import Link from "next/link";
import { db } from "@/src/lib/db";

type SortKey = "date" | "progress";
type SortDir = "asc" | "desc";

export default async function AdminUsersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) {
  const params = await searchParams;
  const sort: SortKey = params.sort === "progress" ? "progress" : "date";
  const dir: SortDir = params.dir === "asc" ? "asc" : "desc";

  const [users, totalLessons] = await Promise.all([
    db.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        _count: {
          select: { lessonProgress: { where: { status: "completed" } } },
        },
        behaviorEvents: {
          orderBy: { createdAt: "desc" },
          take: 1,
          select: { createdAt: true },
        },
      },
    }),
    db.lesson.count(),
  ]);

  // Sort in JS — avoids a raw query for the aggregate sort
  const sorted = [...users].sort((a, b) => {
    let delta = 0;
    if (sort === "date") {
      delta = a.createdAt.getTime() - b.createdAt.getTime();
    } else {
      delta = a._count.lessonProgress - b._count.lessonProgress;
    }
    return dir === "asc" ? delta : -delta;
  });

  function sortLink(key: SortKey) {
    const nextDir = sort === key && dir === "desc" ? "asc" : "desc";
    return `/portal/admin/users?sort=${key}&dir=${nextDir}`;
  }

  function sortIndicator(key: SortKey) {
    if (sort !== key) return null;
    return dir === "desc" ? " ↓" : " ↑";
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Users</h1>
        <span className="text-sm text-slate-500">{users.length} total</span>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-700">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-700 bg-slate-800/60">
              <th className="px-5 py-3 text-left font-medium text-slate-400">
                User
              </th>
              <th className="px-5 py-3 text-left font-medium text-slate-400">
                <Link
                  href={sortLink("date")}
                  className="hover:text-white transition-colors"
                >
                  Signed up{sortIndicator("date")}
                </Link>
              </th>
              <th className="px-5 py-3 text-left font-medium text-slate-400">
                <Link
                  href={sortLink("progress")}
                  className="hover:text-white transition-colors"
                >
                  Progress{sortIndicator("progress")}
                </Link>
              </th>
              <th className="px-5 py-3 text-left font-medium text-slate-400">
                Last active
              </th>
              <th className="px-5 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/50">
            {sorted.map((user) => {
              const completed = user._count.lessonProgress;
              const pct =
                totalLessons > 0
                  ? Math.round((completed / totalLessons) * 100)
                  : 0;
              const lastActive = user.behaviorEvents[0]?.createdAt ?? null;

              return (
                <tr
                  key={user.id}
                  className="bg-slate-800/30 transition-colors hover:bg-slate-800/60"
                >
                  {/* User */}
                  <td className="px-5 py-4">
                    <p className="font-medium text-white">{user.name}</p>
                    <p className="text-xs text-slate-400">{user.email}</p>
                    {user.role === "admin" && (
                      <span className="mt-0.5 inline-block rounded bg-indigo-500/20 px-1.5 py-0.5 text-[10px] font-medium text-indigo-400">
                        admin
                      </span>
                    )}
                  </td>

                  {/* Signed up */}
                  <td className="px-5 py-4 text-slate-300">
                    {user.createdAt.toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </td>

                  {/* Progress */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-700">
                        <div
                          className="h-full rounded-full bg-indigo-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="tabular-nums text-slate-300">
                        {completed}/{totalLessons}
                      </span>
                    </div>
                  </td>

                  {/* Last active */}
                  <td className="px-5 py-4 text-slate-400">
                    {lastActive
                      ? lastActive.toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })
                      : <span className="text-slate-600">—</span>}
                  </td>

                  {/* Link */}
                  <td className="px-5 py-4 text-right">
                    <Link
                      href={`/portal/admin/users/${user.id}`}
                      className="text-xs font-medium text-indigo-400 transition hover:text-indigo-300"
                    >
                      View →
                    </Link>
                  </td>
                </tr>
              );
            })}

            {sorted.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="px-5 py-10 text-center text-sm text-slate-500"
                >
                  No users yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
