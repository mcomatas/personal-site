import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const dir = path.join(process.cwd(), "content", "projects");

export type Project = {
  slug: string;
  title: string;
  summary: string;
  /** Year or status, shown right-aligned in lists */
  meta: string;
  group: "work" | "personal" | "archive";
  order: number;
  stack?: string;
  links: { label: string; href: string }[];
  body: string;
};

export function getProjects(): Project[] {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, f), "utf8"));
      return {
        slug: f.replace(/\.md$/, ""),
        title: data.title,
        summary: data.summary,
        meta: String(data.meta ?? ""),
        group: data.group ?? "personal",
        order: data.order ?? 99,
        stack: data.stack,
        links: data.links ?? [],
        body: content,
      } satisfies Project;
    })
    .sort((a, b) => a.order - b.order);
}

export const getProject = (slug: string) => getProjects().find((p) => p.slug === slug);
