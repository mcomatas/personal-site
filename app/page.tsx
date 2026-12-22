import Link from "next/link";
import { GroupedProjects } from "@/components/project-list";
import { getProjects } from "@/lib/projects";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <div className="space-y-12">
      <section>
        <h1 className="text-2xl font-semibold tracking-tight text-head">{site.name}</h1>
        <p className="text-dim">{site.tagline}</p>
      </section>

      <section className="space-y-4 leading-relaxed">
        <p>
          I'm a software engineer at Nokia. I test fiber optic systems and help build tools and automation that make testing easier and faster.
        </p>
        <p>
          I studied Computer Science and Psychology, with a minor in Math, at Rutgers. Now I'm pursuing my master's degree in Computer Science at Stevens.
          Away from work I have many interests such as movies, gaming, and running.
        </p>
        <p>
          I'm currently working on Nexus, a social website inspired by Letterboxd.
        </p>
      </section>

      <GroupedProjects projects={getProjects()} />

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
