import type { Metadata } from "next";
import { ProjectList } from "@/components/project-list";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = { title: "Archive" };

export default function Archive() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight text-head">Archive</h1>
      <p className="text-dim">Older projects, kept around for the record.</p>
      <div className="pt-4">
        <ProjectList projects={getProjects().filter((p) => p.group === "archive")} />
      </div>
    </div>
  );
}
