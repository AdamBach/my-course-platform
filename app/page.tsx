import Link from "next/link";
import Logo from "@/components/logo";
import { getCurrentUser } from "@/src/lib/auth";

const features = [
  {
    title: "Prompt Engineering",
    description: "Learn how to write precise, effective prompts that get consistent results from Claude.",
  },
  {
    title: "Claude Code CLI",
    description: "Master the terminal-based workflow to build, edit, and iterate on real projects.",
  },
  {
    title: "App Router & Next.js 15",
    description: "Build modern full-stack apps using the latest Next.js features and conventions.",
  },
  {
    title: "Database & Auth",
    description: "Integrate Postgres, Prisma, and authentication into your project from scratch.",
  },
  {
    title: "Deploying to Production",
    description: "Ship your app to Vercel with custom domains, environment variables, and CI.",
  },
  {
    title: "Real-World Workflows",
    description: "Work the way professionals do — git, code review, iteration, and debugging with AI.",
  },
];

const modules = [
  {
    number: "01",
    title: "Foundations",
    description: "Set up your environment, learn the CLI, and build your first page with Claude Code.",
    lessons: 4,
  },
  {
    number: "02",
    title: "Building the UI",
    description: "Design and implement the full landing page, dashboard, and course viewer.",
    lessons: 4,
  },
  {
    number: "03",
    title: "Backend & Data",
    description: "Add a database, user authentication, and real course content management.",
    lessons: 4,
  },
  {
    number: "04",
    title: "Ship It",
    description: "Deploy to production, set up a custom domain, and handle real user traffic.",
    lessons: 4,
  },
];

export default async function Home() {
  const user = await getCurrentUser();

  return (
    <div className="min-h-screen bg-slate-900 text-white">

      {/* Nav */}
      <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-900/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Logo size="default" variant="dark" />
          <div className="flex items-center gap-3">
            {user ? (
              <Link
                href="/portal"
                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500"
              >
                Go to Portal
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="hidden rounded-lg px-4 py-2 text-sm font-medium text-slate-300 transition hover:text-white sm:block"
                >
                  Sign in
                </Link>
                <Link
                  href="/signup"
                  className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500"
                >
                  Start Free
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 py-20 text-center md:py-32">
        <div className="mx-auto max-w-3xl">
          <span className="mb-6 inline-block rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm font-medium text-indigo-400">
            Free · 16 Lessons · Beginner Friendly
          </span>
          <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Learn Claude Code by building a real product
          </h1>
          <p className="mt-6 text-base leading-relaxed text-slate-400 sm:text-lg">
            A free course where you build this exact platform from scratch. 16 lessons. No experience needed.
          </p>
          <div className="mt-10">
            <Link
              href={user ? "/portal" : "/signup"}
              className="inline-block w-full rounded-full bg-indigo-600 px-7 py-3 text-base font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-500 sm:w-auto"
            >
              {user ? "Continue Learning" : "Start Building"}
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-slate-800 bg-slate-800/30 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-4 text-center text-2xl font-bold text-white sm:text-3xl">What you&apos;ll learn</h2>
          <p className="mb-14 text-center text-slate-400">
            Everything you need to build and ship a full-stack app with AI.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-slate-700 bg-slate-800 p-6 transition hover:border-indigo-500/50"
              >
                <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/20">
                  <div className="h-3 w-3 rounded-full bg-indigo-400" />
                </div>
                <h3 className="mb-2 text-base font-semibold text-white">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-slate-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modules */}
      <section id="modules" className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-4 text-center text-2xl font-bold text-white sm:text-3xl">Course Modules</h2>
          <p className="mb-14 text-center text-slate-400">
            Four focused modules, each ending with something real you can show off.
          </p>
          <div className="grid gap-6 sm:grid-cols-2">
            {modules.map((module) => (
              <div
                key={module.number}
                className="rounded-xl border border-slate-700 bg-slate-800/50 p-6 transition hover:border-indigo-500/50 sm:p-8"
              >
                <div className="mb-4 flex items-start justify-between">
                  <span className="text-4xl font-bold text-indigo-500/40">{module.number}</span>
                  <span className="rounded-full border border-slate-600 px-3 py-1 text-xs text-slate-400">
                    {module.lessons} lessons
                  </span>
                </div>
                <h3 className="mb-2 text-xl font-bold text-white">{module.title}</h3>
                <p className="text-sm leading-relaxed text-slate-400">{module.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-slate-800 bg-indigo-600/10 py-24">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">Ready to start building?</h2>
          <p className="mt-4 text-base text-slate-400 sm:text-lg">
            Join thousands of developers learning to build with Claude Code. Free, forever.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href={user ? "/portal" : "/signup"}
              className="w-full rounded-xl bg-indigo-600 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-500 sm:w-auto"
            >
              {user ? "Continue Learning" : "Start Building — It's Free"}
            </Link>
            <a
              href="#modules"
              className="w-full rounded-xl border border-slate-600 px-8 py-4 text-base font-medium text-slate-300 transition hover:border-slate-400 hover:text-white sm:w-auto"
            >
              View Curriculum
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8">
        <div className="mx-auto max-w-6xl px-6 text-center text-sm text-slate-500">
          <Logo size="small" variant="light" />
          <span className="mt-1 block">&copy; {new Date().getFullYear()} Claude Course. All rights reserved.</span>
        </div>
      </footer>

    </div>
  );
}
