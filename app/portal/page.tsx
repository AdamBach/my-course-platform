import { getCurrentUser } from "@/src/lib/auth";
import { db } from "@/src/lib/db";

export default async function PortalPage() {
  const user = await getCurrentUser();

  const modules = await db.module.findMany({
    include: { lessons: { orderBy: { order: "asc" } } },
    orderBy: { order: "asc" },
  });

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      {/* Welcome */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white">
          Welcome back, {user!.name.split(" ")[0]}
        </h1>
        <p className="mt-2 text-slate-400">Pick up where you left off.</p>
      </div>

      {/* Modules */}
      <div className="space-y-6">
        {modules.map((mod) => (
          <div
            key={mod.id}
            className="rounded-xl border border-slate-700 bg-slate-800 p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">{mod.title}</h2>
              <span className="rounded-full border border-slate-600 px-3 py-1 text-xs text-slate-400">
                {mod.lessons.length} {mod.lessons.length === 1 ? "lesson" : "lessons"}
              </span>
            </div>
            <p className="mb-5 text-sm text-slate-400">{mod.description}</p>
            <ul className="space-y-2">
              {mod.lessons.map((lesson) => (
                <li
                  key={lesson.id}
                  className="flex items-center gap-3 rounded-lg border border-slate-700 bg-slate-700/30 px-4 py-3"
                >
                  <div className="h-2 w-2 shrink-0 rounded-full bg-indigo-500/50" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-white">
                      {lesson.title}
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      {lesson.subtitle} · {lesson.readTime} min read
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
