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
          I&apos;m a verification engineer at Nokia Bell Labs, where I help build fiber optic
          systems and write the web tools and test automation around them.
        </p>
        <p>
          I studied Computer Science and Psychology, with a minor in Math, at Rutgers. Away from the
          keyboard I speedrun Super Mario 64, play competitive Super Smash Bros. Melee, lift weights,
          and make videos.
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
