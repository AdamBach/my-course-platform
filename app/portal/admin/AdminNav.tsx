"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { label: "Dashboard", href: "/portal/admin" },
  { label: "Users", href: "/portal/admin/users" },
  { label: "Templates", href: "/portal/admin/templates" },
  { label: "Settings", href: "/portal/admin/settings" },
];

export default function AdminNav() {
  const pathname = usePathname();

  return (
    <nav className="border-b border-slate-700">
      <div className="mx-auto max-w-6xl px-6">
        <ul className="flex gap-1">
          {tabs.map((tab) => {
            const isActive =
              tab.href === "/portal/admin"
                ? pathname === "/portal/admin"
                : pathname.startsWith(tab.href);

            return (
              <li key={tab.href}>
                <Link
                  href={tab.href}
                  className={[
                    "inline-block border-b-2 px-4 py-3 text-sm font-medium transition-colors",
                    isActive
                      ? "border-indigo-500 text-white"
                      : "border-transparent text-slate-400 hover:text-white",
                  ].join(" ")}
                >
                  {tab.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
