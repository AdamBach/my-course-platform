import Link from "next/link";
import { notFound } from "next/navigation";
import { getCurrentUser } from "@/src/lib/auth";
import { db } from "@/src/lib/db";
import { trackEvent } from "@/src/lib/tracking";
import LessonActions from "./LessonActions";
import LessonTracker from "./LessonTracker";
import CodeBlock from "./CodeBlock";

// ---------------------------------------------------------------------------
// Inline renderer — styling delegated to .lesson-content CSS
// ---------------------------------------------------------------------------
function renderInline(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**"))
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("`") && part.endsWith("`"))
      return <code key={i}>{part.slice(1, -1)}</code>;
    return part;
  });
}

// ---------------------------------------------------------------------------
// Block renderer — styling delegated to .lesson-content CSS
// ---------------------------------------------------------------------------
function renderContent(content: string): React.ReactNode[] {
  const lines = content.split("\n");
  const nodes: React.ReactNode[] = [];
  let listItems: string[] = [];
  let listType: "ul" | "ol" | null = null;
  let blockquoteLines: string[] = [];
  let inCodeBlock = false;
  let codeLang = "";
  let codeLines: string[] = [];

  const flushList = () => {
    if (!listItems.length) return;
    const Tag = listType === "ol" ? "ol" : "ul";
    nodes.push(
      <Tag key={nodes.length}>
        {listItems.map((item, i) => <li key={i}>{renderInline(item)}</li>)}
      </Tag>
    );
    listItems = [];
    listType = null;
  };

  const flushBlockquote = () => {
    if (!blockquoteLines.length) return;
    nodes.push(
      <blockquote key={nodes.length}>
        {blockquoteLines.map((line, i) => <p key={i}>{renderInline(line)}</p>)}
      </blockquote>
    );
    blockquoteLines = [];
  };

  const flush = () => { flushList(); flushBlockquote(); };

  for (const line of lines) {
    // ── Code fence ──────────────────────────────────────────────────────────
    if (line.trimStart().startsWith("```")) {
      if (inCodeBlock) {
        nodes.push(<CodeBlock key={nodes.length} code={codeLines.join("\n")} lang={codeLang} />);
        codeLines = [];
        codeLang = "";
        inCodeBlock = false;
      } else {
        flush();
        codeLang = line.trimStart().slice(3).trim();
        inCodeBlock = true;
      }
      continue;
    }
    if (inCodeBlock) { codeLines.push(line); continue; }

    // ── Headings ─────────────────────────────────────────────────────────────
    if (line.startsWith("### "))      { flush(); nodes.push(<h3 key={nodes.length}>{line.slice(4)}</h3>); }
    else if (line.startsWith("## ")) { flush(); nodes.push(<h2 key={nodes.length}>{line.slice(3)}</h2>); }
    else if (line.startsWith("# "))  { flush(); nodes.push(<h1 key={nodes.length}>{line.slice(2)}</h1>); }
    // ── Blockquote ───────────────────────────────────────────────────────────
    else if (line.startsWith("> ")) {
      flushList();
      blockquoteLines.push(line.slice(2));
    }
    // ── Image ────────────────────────────────────────────────────────────────
    else if (/^!\[([^\]]*)\]\(([^)]+)\)$/.test(line.trim())) {
      flush();
      const [, alt, src] = line.trim().match(/^!\[([^\]]*)\]\(([^)]+)\)$/)!;
      // eslint-disable-next-line @next/next/no-img-element
      nodes.push(<img key={nodes.length} src={src} alt={alt} />);
    }
    // ── Ordered list ─────────────────────────────────────────────────────────
    else if (/^\d+\.\s/.test(line)) {
      flushBlockquote();
      if (listType !== "ol") { flushList(); listType = "ol"; }
      listItems.push(line.replace(/^\d+\.\s/, ""));
    }
    // ── Unordered list ───────────────────────────────────────────────────────
    else if (line.startsWith("- ") || line.startsWith("* ")) {
      flushBlockquote();
      if (listType !== "ul") { flushList(); listType = "ul"; }
      listItems.push(line.slice(2));
    }
    // ── Blank line ───────────────────────────────────────────────────────────
    else if (line.trim() === "") {
      flush();
    }
    // ── Paragraph ────────────────────────────────────────────────────────────
    else {
      flush();
      nodes.push(<p key={nodes.length}>{renderInline(line)}</p>);
    }
  }

  flush();
  return nodes;
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default async function LessonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await getCurrentUser();

  const lesson = await db.lesson.findUnique({
    where: { id },
    include: {
      module: true,
      lessonProgress: { where: { userId: user!.id } },
    },
  });

  if (!lesson) notFound();

  // Find the next lesson globally by order
  const nextLesson = await db.lesson.findFirst({
    where: { order: { gt: lesson.order } },
    orderBy: { order: "asc" },
    select: { id: true },
  });

  const progress = lesson.lessonProgress[0];
  const isCompleted = progress?.status === "completed";

  // Auto-start: record first visit without overwriting completed status
  if (!progress) {
    await db.lessonProgress.create({
      data: {
        userId: user!.id,
        lessonId: id,
        status: "not_started",
        startedAt: new Date(),
      },
    });
    trackEvent(user!.id, "lesson_start", { lessonId: id });
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <LessonTracker lessonId={id} />
      {/* Back */}
      <Link
        href={`/portal/modules/${lesson.moduleId}`}
        className="mb-8 inline-flex items-center gap-1.5 text-sm text-slate-400 transition hover:text-white"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        {lesson.module.title}
      </Link>

      {/* Header */}
      <div className="mb-8 border-b border-slate-700 pb-8">
        <div className="mb-3 flex flex-wrap items-center gap-3 text-xs text-slate-500">
          <span>{lesson.module.title}</span>
          <span>·</span>
          <span>{lesson.readTime} min read</span>
          {isCompleted && (
            <>
              <span>·</span>
              <span className="flex items-center gap-1 text-green-400">
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Completed
              </span>
            </>
          )}
        </div>
        <h1 className="text-3xl font-bold text-white">{lesson.title}</h1>
        <p className="mt-2 text-slate-400">{lesson.subtitle}</p>
      </div>

      {/* Content */}
      <div className="lesson-content mb-12">{renderContent(lesson.content)}</div>

      {/* Actions */}
      <div className="border-t border-slate-700 pt-8">
        <LessonActions
          lessonId={id}
          isCompleted={isCompleted}
          nextLessonId={nextLesson?.id ?? null}
        />
      </div>
    </div>
  );
}
