import { redirect } from "next/navigation";
import { getCurrentUser } from "@/src/lib/auth";
import AdminNav from "./AdminNav";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") redirect("/portal");

  return (
    <div>
      <div className="border-b border-slate-800 bg-slate-900/60 px-6 py-3">
        <p className="mx-auto max-w-6xl text-xs font-medium uppercase tracking-widest text-slate-500">
          Admin
        </p>
      </div>
      <AdminNav />
      <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
    </div>
  );
}
