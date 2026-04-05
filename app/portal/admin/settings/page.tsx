import { db } from "@/src/lib/db";
import SettingRow from "./SettingRow";

const SETTINGS = [
  {
    key: "NEXT_PUBLIC_SITE_URL",
    label: "Site URL",
    description:
      "The public base URL of this site. Used in email links and the {{portalUrl}} template variable.",
    placeholder: "https://example.com",
  },
  {
    key: "EMAIL_FROM",
    label: "From address",
    description:
      "The sender address for all outgoing emails (e.g. noreply@example.com or Acme <noreply@example.com>).",
    placeholder: "Acme Course <noreply@example.com>",
  },
  {
    key: "BOOKING_URL",
    label: "Booking URL",
    description:
      "Link to your calendar or booking page. Can be injected into templates via {{bookingUrl}}.",
    placeholder: "https://cal.com/yourname",
  },
];

export default async function AdminSettingsPage() {
  const rows = await db.setting.findMany({
    where: { key: { in: SETTINGS.map((s) => s.key) } },
  });

  const valueMap = Object.fromEntries(rows.map((r) => [r.key, r.value]));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="mt-1 text-sm text-slate-400">
          Stored in the database — no redeploy needed.
        </p>
      </div>

      <div className="space-y-4">
        {SETTINGS.map((s) => (
          <SettingRow
            key={s.key}
            settingKey={s.key}
            label={s.label}
            description={s.description}
            placeholder={s.placeholder}
            currentValue={valueMap[s.key] ?? ""}
          />
        ))}
      </div>
    </div>
  );
}
