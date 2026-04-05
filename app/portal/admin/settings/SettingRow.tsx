"use client";

import { useActionState } from "react";
import { saveSetting, type SaveState } from "./actions";

export default function SettingRow({
  label,
  description,
  settingKey,
  currentValue,
  placeholder,
}: {
  label: string;
  description: string;
  settingKey: string;
  currentValue: string;
  placeholder?: string;
}) {
  const [state, formAction, pending] = useActionState<SaveState, FormData>(
    saveSetting,
    null
  );

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
      <div className="mb-3">
        <p className="text-sm font-medium text-white">{label}</p>
        <p className="mt-0.5 text-xs text-slate-500">{description}</p>
        <p className="mt-0.5 font-mono text-[11px] text-slate-600">{settingKey}</p>
      </div>

      <form action={formAction} className="flex items-center gap-3">
        <input type="hidden" name="key" value={settingKey} />
        <input
          name="value"
          defaultValue={currentValue}
          placeholder={placeholder}
          className="flex-1 rounded-lg border border-slate-600 bg-slate-900 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
        />
        <button
          type="submit"
          disabled={pending}
          className="shrink-0 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500 disabled:opacity-50"
        >
          {pending ? "Saving…" : "Save"}
        </button>
      </form>

      {state?.ok === true && (
        <p className="mt-2 text-xs text-green-400">Saved.</p>
      )}
      {state?.ok === false && (
        <p className="mt-2 text-xs text-red-400">{state.error}</p>
      )}
    </div>
  );
}
