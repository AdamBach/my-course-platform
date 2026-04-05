import Link from "next/link";
import DownloadButton from "./DownloadButton";

type Skill = {
  name: string;
  description: string;
  prompt: string;
};

type Category = {
  name: string;
  description: string;
  color: {
    badge: string;
    border: string;
    heading: string;
    dot: string;
  };
  skills: Skill[];
};

const categories: Category[] = [
  {
    name: "Development",
    description: "Engineering, code quality, and technical workflows",
    color: {
      badge: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
      border: "border-indigo-500/20 hover:border-indigo-500/50",
      heading: "text-indigo-400",
      dot: "bg-indigo-500",
    },
    skills: [
      {
        name: "Code Review",
        description: "Reviews code for bugs, performance issues, and best practices with actionable feedback.",
        prompt: `Review the provided code thoroughly. Check for:\n- Logic errors and edge cases\n- Performance bottlenecks\n- Security vulnerabilities\n- Adherence to language idioms and best practices\n- Naming clarity and code readability\n\nProvide structured feedback with specific line references and suggested fixes.`,
      },
      {
        name: "Debug Assistant",
        description: "Diagnoses bugs step-by-step and suggests targeted fixes with explanations.",
        prompt: `Help debug the reported issue by:\n1. Reproducing the problem mentally from the provided context\n2. Identifying the most likely root cause\n3. Suggesting a minimal, targeted fix\n4. Explaining why the bug occurred to prevent recurrence`,
      },
      {
        name: "API Designer",
        description: "Designs clean RESTful or GraphQL APIs following industry conventions.",
        prompt: `Design an API for the described feature. Include:\n- Endpoint paths and HTTP methods\n- Request/response shapes with example payloads\n- Status codes and error formats\n- Authentication requirements\n- Any pagination or filtering patterns`,
      },
      {
        name: "Test Writer",
        description: "Generates comprehensive unit and integration tests with good coverage.",
        prompt: `Write tests for the provided code. Cover:\n- Happy path scenarios\n- Edge cases and boundary conditions\n- Error and exception handling\n- Any async behaviour\n\nUse the project's existing test framework and follow its conventions.`,
      },
      {
        name: "Refactor Guide",
        description: "Identifies code smells and rewrites functions to be cleaner and more maintainable.",
        prompt: `Refactor the provided code to improve quality without changing behaviour. Focus on:\n- Reducing complexity and nesting\n- Extracting reusable functions\n- Improving naming\n- Eliminating duplication\n\nExplain each change briefly.`,
      },
    ],
  },
  {
    name: "Marketing",
    description: "Copywriting, campaigns, and audience growth",
    color: {
      badge: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
      border: "border-cyan-500/20 hover:border-cyan-500/50",
      heading: "text-cyan-400",
      dot: "bg-cyan-500",
    },
    skills: [
      {
        name: "Copy Writer",
        description: "Writes persuasive marketing copy for ads, landing pages, and product descriptions.",
        prompt: `Write marketing copy for the described product or campaign. The copy should:\n- Lead with the core value proposition\n- Address the reader's pain point directly\n- Use a clear, confident tone\n- End with a strong call to action\n\nProvide 2–3 variations at different lengths.`,
      },
      {
        name: "SEO Optimizer",
        description: "Analyzes content and rewrites it to rank higher without sacrificing readability.",
        prompt: `Optimize the provided content for SEO. Steps:\n1. Identify the primary and secondary keywords\n2. Rewrite headings to include keywords naturally\n3. Improve meta title and description\n4. Suggest internal linking opportunities\n5. Flag any thin or duplicate content`,
      },
      {
        name: "Social Media",
        description: "Drafts platform-native posts for Twitter/X, LinkedIn, and Instagram.",
        prompt: `Create social media posts for the provided topic or announcement. Write:\n- A Twitter/X thread (3–5 tweets)\n- A LinkedIn post (professional, insight-led)\n- An Instagram caption (visual, with hashtag suggestions)\n\nMatch the tone to each platform's audience.`,
      },
      {
        name: "Email Campaign",
        description: "Writes high-converting email sequences from welcome series to re-engagement.",
        prompt: `Write an email sequence for the described goal. For each email include:\n- Subject line (with A/B variant)\n- Preview text\n- Body copy\n- CTA\n\nEnsure each email has one clear objective and builds on the previous.`,
      },
      {
        name: "Brand Voice",
        description: "Develops a consistent brand voice guide and rewrites content to match it.",
        prompt: `Define a brand voice for the described company. Deliver:\n- 3–4 voice attributes with do/don't examples\n- A tone-of-voice scale (formal ↔ casual, serious ↔ playful)\n- Before/after rewrites of sample sentences\n- A short style guide summary`,
      },
    ],
  },
  {
    name: "Business",
    description: "Strategy, operations, and professional communication",
    color: {
      badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      border: "border-emerald-500/20 hover:border-emerald-500/50",
      heading: "text-emerald-400",
      dot: "bg-emerald-500",
    },
    skills: [
      {
        name: "Meeting Notes",
        description: "Summarizes meetings into clean notes with decisions, action items, and owners.",
        prompt: `Summarize the provided meeting transcript or notes. Output:\n- **Date & Attendees**\n- **Key Discussion Points** (bullet list)\n- **Decisions Made**\n- **Action Items** (owner, task, due date)\n- **Open Questions**\n\nBe concise — each section should be scannable in under 30 seconds.`,
      },
      {
        name: "Proposal Writer",
        description: "Creates structured business proposals with executive summaries and pricing.",
        prompt: `Write a business proposal for the described project or service. Structure:\n1. Executive Summary\n2. Problem Statement\n3. Proposed Solution\n4. Scope of Work\n5. Timeline\n6. Investment / Pricing\n7. Why Us\n8. Next Steps`,
      },
      {
        name: "Market Research",
        description: "Synthesizes market trends, competitors, and customer segments into clear insights.",
        prompt: `Conduct market research analysis for the described product or industry. Cover:\n- Market size and growth trend\n- Top 3–5 competitors with positioning summary\n- Customer segments and key pain points\n- Opportunities and threats\n- Recommended positioning angle`,
      },
      {
        name: "Financial Summary",
        description: "Explains financial reports, metrics, and forecasts in plain language.",
        prompt: `Summarize the provided financial data in plain language for a non-finance audience. Include:\n- Key headline numbers and what they mean\n- Period-over-period changes and why they matter\n- 2–3 areas of strength\n- 2–3 areas of concern or risk\n- One-paragraph executive summary`,
      },
      {
        name: "Strategy Planner",
        description: "Facilitates strategic planning sessions and produces clear roadmaps.",
        prompt: `Help develop a strategic plan for the described goal or challenge. Deliver:\n- Situation assessment (where we are)\n- Strategic objectives (where we want to go)\n- Key initiatives with owners\n- Success metrics (KPIs)\n- 90-day quick wins\n- 12-month roadmap`,
      },
    ],
  },
  {
    name: "Claude Code",
    description: "Supercharge your Claude Code CLI workflow",
    color: {
      badge: "bg-violet-500/10 text-violet-400 border-violet-500/20",
      border: "border-violet-500/20 hover:border-violet-500/50",
      heading: "text-violet-400",
      dot: "bg-violet-500",
    },
    skills: [
      {
        name: "Git Workflow",
        description: "Manages commits, branches, PRs, and conflict resolution using best practices.",
        prompt: `Handle the described git task following professional conventions:\n- Use conventional commit message format\n- Keep commits atomic and focused\n- Suggest branch naming following git-flow\n- Flag any risky operations and confirm before running them\n- Summarize what was done at the end`,
      },
      {
        name: "Project Setup",
        description: "Scaffolds new projects with configs, folder structure, and tooling ready to go.",
        prompt: `Set up a new project for the described stack. Tasks:\n1. Create the recommended folder structure\n2. Initialise package manager and install core dependencies\n3. Configure linting, formatting, and TypeScript if applicable\n4. Add a .gitignore and README skeleton\n5. Confirm the dev server runs`,
      },
      {
        name: "Documentation",
        description: "Generates README files, API docs, and inline comments from existing code.",
        prompt: `Generate documentation for the provided code or project. Produce:\n- README.md with setup, usage, and API reference\n- Inline JSDoc/TSDoc comments for exported functions\n- Any necessary architecture decision records (ADRs)\n\nTone should be clear and welcoming for new contributors.`,
      },
      {
        name: "Performance Audit",
        description: "Profiles and optimises slow code paths, queries, and bundle sizes.",
        prompt: `Audit the described performance issue. Steps:\n1. Identify the bottleneck (CPU, I/O, network, render)\n2. Measure or estimate the current baseline\n3. Propose ranked optimisations by impact vs effort\n4. Implement the top fix\n5. Describe how to verify the improvement`,
      },
      {
        name: "Security Review",
        description: "Scans for OWASP vulnerabilities, secrets exposure, and insecure patterns.",
        prompt: `Review the provided code or configuration for security issues. Check for:\n- Injection vulnerabilities (SQL, command, XSS)\n- Exposed secrets or credentials\n- Insecure authentication or session handling\n- Missing input validation\n- Dependency vulnerabilities\n\nRank findings by severity and provide remediation steps.`,
      },
    ],
  },
];

export default function SkillsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      {/* Header */}
      <div className="mb-2">
        <Link
          href="/portal"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-slate-400 transition hover:text-white"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to portal
        </Link>
      </div>

      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white">Skills Directory</h1>
        <p className="mt-3 max-w-2xl text-slate-400">
          Skills files are reusable prompt templates you install into Claude Code with{" "}
          <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-sm text-indigo-300">/skills</code>.
          Each skill gives Claude a precise set of instructions for a specific task — so you get
          consistent, high-quality output without re-explaining context every time.
        </p>
      </div>

      {/* Categories */}
      <div className="space-y-12">
        {categories.map((cat) => (
          <section key={cat.name}>
            {/* Category heading */}
            <div className="mb-5 flex items-center gap-3">
              <div className={`h-3 w-3 rounded-full ${cat.color.dot}`} />
              <h2 className={`text-lg font-bold ${cat.color.heading}`}>{cat.name}</h2>
              <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${cat.color.badge}`}>
                {cat.skills.length} skills
              </span>
              <span className="text-sm text-slate-500">{cat.description}</span>
            </div>

            {/* Skill cards */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {cat.skills.map((skill) => (
                <div
                  key={skill.name}
                  className={`flex flex-col justify-between rounded-xl border bg-slate-800/50 p-5 transition ${cat.color.border}`}
                >
                  <div>
                    <p className="text-sm font-semibold text-white">{skill.name}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{skill.description}</p>
                  </div>
                  <div className="mt-4">
                    <DownloadButton
                      name={skill.name}
                      description={skill.description}
                      category={cat.name}
                      prompt={skill.prompt}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Installation instructions */}
      <div className="mt-16 rounded-2xl border border-slate-700 bg-slate-800/50 p-8">
        <h2 className="mb-2 text-xl font-bold text-white">How to install a skill</h2>
        <p className="mb-6 text-sm text-slate-400">
          Skill files are plain Markdown files that live in your{" "}
          <code className="rounded bg-slate-800 px-1 font-mono text-sm text-indigo-300">~/.claude/skills/</code>{" "}
          directory. Claude Code picks them up automatically.
        </p>

        <ol className="space-y-5">
          {[
            {
              step: "1",
              title: "Download the skill file",
              body: 'Click the Download button on any skill above. A <code>.md</code> file will save to your downloads folder.',
            },
            {
              step: "2",
              title: "Move it to your skills directory",
              code: "mkdir -p ~/.claude/skills\nmv ~/Downloads/<skill-name>.md ~/.claude/skills/",
            },
            {
              step: "3",
              title: "Use it in Claude Code",
              body: 'Open a project in Claude Code and type <code>/skills</code> to see available skills, then invoke one by name.',
              code: "/skills code-review",
            },
            {
              step: "4",
              title: "Customise as needed",
              body: "Skill files are plain Markdown — open any file in your editor and adjust the prompt to fit your workflow.",
            },
          ].map(({ step, title, body, code }) => (
            <li key={step} className="flex gap-4">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-700 text-xs font-bold text-white">
                {step}
              </div>
              <div className="min-w-0 pt-0.5">
                <p className="text-sm font-semibold text-white">{title}</p>
                {body && (
                  <p
                    className="mt-1 text-sm text-slate-400"
                    dangerouslySetInnerHTML={{ __html: body }}
                  />
                )}
                {code && (
                  <pre className="mt-2 overflow-x-auto rounded-lg border border-slate-700 bg-slate-950 p-3 text-xs text-slate-300">
                    {code}
                  </pre>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
