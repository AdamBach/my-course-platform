import { redirect } from "next/navigation";
import Link from "next/link";
import Logo from "@/components/logo";
import { getCurrentUser, getSession } from "@/src/lib/auth";

async function signOutAction() {
  "use server";
  const session = await getSession();
  session.destroy();
  redirect("/");
}

export default async function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-900/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/portal">
            <Logo size="default" variant="dark" />
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-400">{user.name}</span>
            <Link
              href="/portal/skills"
              className="text-sm text-slate-400 transition hover:text-white"
            >
              Skills
            </Link>
            <form action={signOutAction}>
              <button
                type="submit"
                className="rounded-lg border border-slate-600 px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-slate-400 hover:text-white"
              >
                Sign out
              </button>
            </form>
          </div>
        </div>
      </nav>
      <main>{children}</main>
    </div>
  );
}
