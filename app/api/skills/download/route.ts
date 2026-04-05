import { NextRequest, NextResponse } from "next/server";
import { readFile } from "fs/promises";
import { join } from "path";
import { getSession } from "@/src/lib/auth";
import { trackEvent } from "@/src/lib/tracking";

export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session.userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const slug = req.nextUrl.searchParams.get("skill");
  if (!slug) {
    return NextResponse.json({ error: "skill parameter is required" }, { status: 400 });
  }

  const sanitized = slug.replace(/[^a-z0-9-]/gi, "");
  if (!sanitized) {
    return NextResponse.json({ error: "Invalid skill slug" }, { status: 400 });
  }

  const filePath = join(process.cwd(), "public", "skills", `${sanitized}.md`);

  let contents: Buffer;
  try {
    contents = await readFile(filePath);
  } catch {
    return NextResponse.json({ error: "Skill not found" }, { status: 404 });
  }

  trackEvent(session.userId, "skill_download", { slug: sanitized });

  return new NextResponse(new Uint8Array(contents), {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": `attachment; filename="${sanitized}.md"`,
    },
  });
}
