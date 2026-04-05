"use client";

import { useActionState, useState } from "react";
import type { TemplateFormState } from "./actions";

const SAMPLE_VARS: Record<string, string> = {
  firstName: "Alex",
  fullName: "Alex Johnson",
  email: "alex@example.com",
  lessonsCompleted: "3",
  portalUrl: "https://example.com/portal",
};

function fillVars(template: string): string {
  return template.replace(/\{\{(\w+)\}\}/g, (match, key) =>
    key in SAMPLE_VARS ? SAMPLE_VARS[key] : match
  );
}

type Template = {
  id?: string;
  slug?: string;
  name: string;
  channel: string;
  triggerEvent: string;
  subject: string;
  html: string;
  delayDays: number;
  active: boolean;
};

export default function TemplateForm({
  template,
  action,
}: {
  template: Template;
  action: (prev: TemplateFormState, data: FormData) => Promise<TemplateFormState>;
}) {
  const [state, formAction, pending] = useActionState(action, null);

  const [subject, setSubject] = useState(template.subject);
  const [html, setHtml] = useState(template.html);
  const [activeTab, setActiveTab] = useState<"edit" | "preview">("edit");

  const previewSubject = fillVars(subject);
  const previewHtml = fillVars(html);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      {/* ── Form ────────────────────────────────────────────────────────── */}
      <form action={formAction} className="space-y-5">
        {state?.error && (
          <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {state.error}
          </div>
        )}

        {/* Slug (new only) */}
        {!template.id && (
          <Field label="Slug" hint="e.g. welcome-day-3 — permanent, used in code">
            <input
              name="slug"
              defaultValue={template.slug ?? ""}
              placeholder="my-template-slug"
              required
              className={inputCls}
            />
          </Field>
        )}

        {/* Name */}
        <Field label="Name">
          <input
            name="name"
            defaultValue={template.name}
            placeholder="Internal display name"
            required
            className={inputCls}
          />
        </Field>

        {/* Channel + Trigger */}
        <div className="grid grid-cols-2 gap-4">
          <Field label="Channel">
            <select name="channel" defaultValue={template.channel} className={inputCls}>
              <option value="email">Email</option>
              <option value="sms">SMS</option>
            </select>
          </Field>
          <Field label="Trigger event">
            <select name="triggerEvent" defaultValue={template.triggerEvent} className={inputCls}>
              <option value="signup">signup</option>
              <option value="lesson_complete">lesson_complete</option>
              <option value="stall_check">stall_check</option>
            </select>
          </Field>
        </div>

        {/* Delay + Active */}
        <div className="grid grid-cols-2 gap-4">
          <Field label="Delay (days)">
            <input
              name="delayDays"
              type="number"
              min={0}
              defaultValue={template.delayDays}
              className={inputCls}
            />
          </Field>
          <Field label="Status">
            <select name="active" defaultValue={String(template.active)} className={inputCls}>
              <option value="true">Active</option>
              <option value="false">Inactive</option>
            </select>
          </Field>
        </div>

        {/* Subject */}
        <Field label="Subject" hint="Supports {{firstName}}, {{lessonsCompleted}}, etc.">
          <input
            name="subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Your subject line"
            required
            className={inputCls}
          />
        </Field>

        {/* Body */}
        <Field label="Body (HTML)" hint="Supports {{variable}} placeholders">
          <textarea
            name="html"
            value={html}
            onChange={(e) => setHtml(e.target.value)}
            rows={14}
            required
            className={`${inputCls} resize-y font-mono text-xs leading-relaxed`}
          />
        </Field>

        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-500 disabled:opacity-50"
        >
          {pending ? "Saving…" : "Save template"}
        </button>
      </form>

      {/* ── Preview ─────────────────────────────────────────────────────── */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          {(["edit", "preview"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium capitalize transition ${
                activeTab === tab
                  ? "bg-slate-700 text-white"
                  : "text-slate-500 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
          <span className="ml-auto text-xs text-slate-600">
            Sample data: {Object.entries(SAMPLE_VARS).map(([k, v]) => `{{${k}}} = "${v}"`).join(" · ")}
          </span>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-700 bg-white">
          {activeTab === "preview" ? (
            <div>
              <div className="border-b border-slate-200 bg-slate-50 px-4 py-3">
                <p className="text-xs text-slate-500">Subject</p>
                <p className="text-sm font-medium text-slate-800">{previewSubject || <em className="text-slate-400">No subject</em>}</p>
              </div>
              <iframe
                srcDoc={`<!doctype html><html><head><meta charset="utf-8"><style>
                  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
                         font-size: 14px; line-height: 1.6; color: #1e293b;
                         max-width: 560px; margin: 0 auto; padding: 24px; }
                  h1 { font-size: 22px; font-weight: 700; margin-bottom: 12px; }
                  p  { margin: 0 0 12px; }
                  ol, ul { margin: 0 0 12px; padding-left: 20px; }
                  a  { color: #4f46e5; }
                  strong { font-weight: 600; }
                </style></head><body>${previewHtml}</body></html>`}
                className="h-96 w-full"
                sandbox="allow-same-origin"
                title="Email preview"
              />
            </div>
          ) : (
            <div className="p-4">
              <p className="mb-2 text-xs font-medium text-slate-500">Raw HTML</p>
              <pre className="overflow-auto rounded bg-slate-900 p-4 text-xs leading-relaxed text-slate-300">
                {html || <span className="text-slate-600">No content yet</span>}
              </pre>
            </div>
          )}
        </div>

        <p className="text-xs text-slate-600">
          Available variables:{" "}
          {Object.keys(SAMPLE_VARS).map((k) => (
            <code key={k} className="mr-1 rounded bg-slate-800 px-1 py-0.5 text-slate-400">
              {`{{${k}}}`}
            </code>
          ))}
        </p>
      </div>
    </div>
  );
}

// ── Helpers ────────────────────────────────────────────────────────────────

const inputCls =
  "w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500";

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between">
        <label className="text-xs font-medium text-slate-400">{label}</label>
        {hint && <span className="text-[11px] text-slate-600">{hint}</span>}
      </div>
      {children}
    </div>
  );
}
