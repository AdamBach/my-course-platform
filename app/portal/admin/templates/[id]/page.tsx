import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/src/lib/db";
import TemplateForm from "../TemplateForm";
import { updateTemplate } from "../actions";

export default async function EditTemplatePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const template = await db.emailTemplate.findUnique({ where: { id } });
  if (!template) notFound();

  const sends = await db.sendLog.count({ where: { templateSlug: template.slug } });

  const boundAction = updateTemplate.bind(null, id);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Link
            href="/portal/admin/templates"
            className="mb-2 inline-flex items-center gap-1.5 text-sm text-slate-400 transition hover:text-white"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Templates
          </Link>
          <h1 className="text-2xl font-bold text-white">{template.name}</h1>
          <p className="mt-1 font-mono text-xs text-slate-500">
            {template.slug} · {sends} send{sends !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      <TemplateForm template={template} action={boundAction} />
    </div>
  );
}
