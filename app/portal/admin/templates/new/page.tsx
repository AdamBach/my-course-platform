import Link from "next/link";
import TemplateForm from "../TemplateForm";
import { createTemplate } from "../actions";

const empty = {
  slug: "",
  name: "",
  channel: "email",
  triggerEvent: "signup",
  subject: "",
  html: "",
  delayDays: 0,
  active: true,
};

export default function NewTemplatePage() {
  return (
    <div className="space-y-6">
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
        <h1 className="text-2xl font-bold text-white">New Template</h1>
      </div>

      <TemplateForm template={empty} action={createTemplate} />
    </div>
  );
}
