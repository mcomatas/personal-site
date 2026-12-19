import type { Metadata } from "next";
import Link from "next/link";
import { GroupedProjects } from "@/components/project-list";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = { title: "Projects" };

export default function Projects() {
  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold tracking-tight text-head">Projects</h1>
      <GroupedProjects projects={getProjects().filter((p) => p.group !== "archive")} />
      <p className="text-sm text-dim">
        Older work lives in the{" "}
        <Link href="/archive/" className="text-accent underline underline-offset-4 decoration-1">
          archive
        </Link>
        .
      </p>
    </div>
  );
}
