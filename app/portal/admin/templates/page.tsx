import Link from "next/link";
import { db } from "@/src/lib/db";

const TRIGGER_LABELS: Record<string, string> = {
  signup: "Signup",
  lesson_complete: "Lesson complete",
  stall_check: "Stall check",
};

export default async function AdminTemplatesPage() {
  const [templates, sendCounts] = await Promise.all([
    db.emailTemplate.findMany({ orderBy: { createdAt: "asc" } }),
    db.sendLog.groupBy({ by: ["templateSlug"], _count: { id: true } }),
  ]);

  const countMap = Object.fromEntries(
    sendCounts.map((r) => [r.templateSlug, r._count.id])
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Templates</h1>
        <Link
          href="/portal/admin/templates/new"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500"
        >
          + New Template
        </Link>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-700">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-700 bg-slate-800/60">
              <th className="px-5 py-3 text-left font-medium text-slate-400">Name</th>
              <th className="px-5 py-3 text-left font-medium text-slate-400">Channel</th>
              <th className="px-5 py-3 text-left font-medium text-slate-400">Trigger</th>
              <th className="px-5 py-3 text-left font-medium text-slate-400">Delay</th>
              <th className="px-5 py-3 text-left font-medium text-slate-400">Sends</th>
              <th className="px-5 py-3 text-left font-medium text-slate-400">Status</th>
              <th className="px-5 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700/50">
            {templates.map((t) => (
              <tr
                key={t.id}
                className="bg-slate-800/30 transition-colors hover:bg-slate-800/60"
              >
                <td className="px-5 py-4">
                  <p className="font-medium text-white">{t.name}</p>
                  <p className="font-mono text-xs text-slate-500">{t.slug}</p>
                </td>
                <td className="px-5 py-4">
                  <span className="rounded bg-slate-700 px-2 py-0.5 text-xs text-slate-300">
                    {t.channel}
                  </span>
                </td>
                <td className="px-5 py-4 text-slate-300">
                  {TRIGGER_LABELS[t.triggerEvent] ?? t.triggerEvent}
                </td>
                <td className="px-5 py-4 text-slate-400">
                  {t.delayDays === 0 ? "Immediate" : `${t.delayDays}d`}
                </td>
                <td className="px-5 py-4 tabular-nums text-slate-300">
                  {countMap[t.slug] ?? 0}
                </td>
                <td className="px-5 py-4">
                  <span
                    className={`rounded px-2 py-0.5 text-[11px] font-medium ${
                      t.active
                        ? "bg-green-500/20 text-green-400"
                        : "bg-slate-700 text-slate-500"
                    }`}
                  >
                    {t.active ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="px-5 py-4 text-right">
                  <Link
                    href={`/portal/admin/templates/${t.id}`}
                    className="text-xs font-medium text-indigo-400 transition hover:text-indigo-300"
                  >
                    Edit →
                  </Link>
                </td>
              </tr>
            ))}
            {templates.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="px-5 py-10 text-center text-sm text-slate-500"
                >
                  No templates yet.{" "}
                  <Link
                    href="/portal/admin/templates/new"
                    className="text-indigo-400 hover:underline"
                  >
                    Create one
                  </Link>
                  .
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
