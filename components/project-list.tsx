import Link from "next/link";
import type { Project } from "@/lib/projects";

export function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <ul className="divide-y divide-line">
      {projects.map((p) => (
        <li key={p.slug}>
          <Link href={`/projects/${p.slug}/`} className="group flex items-baseline gap-4 py-3">
            <div className="min-w-0 flex-1">
              <div className="text-fg group-hover:text-accent">{p.title}</div>
              <div className="text-sm text-dim">{p.summary}</div>
            </div>
            <span className="shrink-0 font-mono text-xs text-dim">{p.meta}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function GroupedProjects({ projects }: { projects: Project[] }) {
  const groups = [
    { label: "At Nokia", items: projects.filter((p) => p.group === "work") },
    { label: "Personal", items: projects.filter((p) => p.group === "personal") },
  ].filter((g) => g.items.length > 0);
  return (
    <div className="space-y-10">
      {groups.map((g) => (
        <section key={g.label}>
          <h2 className="mb-1 font-mono text-xs uppercase tracking-wider text-dim">{g.label}</h2>
          <ProjectList projects={g.items} />
        </section>
      ))}
    </div>
  );
}
