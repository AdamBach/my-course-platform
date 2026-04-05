import { db } from "@/src/lib/db";

export default async function TestPage() {
  const modules = await db.module.findMany({
    include: { lessons: { orderBy: { order: "asc" } } },
    orderBy: { order: "asc" },
  });

  return (
    <div style={{ fontFamily: "monospace", padding: "2rem", maxWidth: "800px" }}>
      <h1>DB Test</h1>
      <p>{modules.length} module(s) found</p>
      {modules.map((mod) => (
        <div key={mod.id} style={{ marginTop: "1.5rem", borderTop: "1px solid #ccc", paddingTop: "1rem" }}>
          <strong>
            [{mod.order}] {mod.title}
          </strong>
          <p style={{ color: "#555", margin: "0.25rem 0" }}>{mod.description}</p>
          <ul style={{ marginTop: "0.5rem", paddingLeft: "1.5rem" }}>
            {mod.lessons.map((lesson) => (
              <li key={lesson.id}>
                [{lesson.order}] {lesson.title} —{" "}
                <em>{lesson.subtitle}</em> ({lesson.readTime} min)
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
