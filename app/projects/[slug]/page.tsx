import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getProject, getProjects } from "@/lib/projects";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();

  return (
    <article>
      <Link href="/projects/" className="text-sm text-dim hover:text-accent">
        ← Projects
      </Link>
      <h1 className="mt-6 text-2xl font-semibold tracking-tight text-head">{p.title}</h1>
      <p className="mt-1 text-dim">{p.summary}</p>

      <dl className="mt-5 grid grid-cols-[5rem_1fr] gap-y-1 font-mono text-xs">
        <dt className="text-dim">{/^\d{4}$/.test(p.meta) ? "year" : "status"}</dt>
        <dd>{p.meta}</dd>
        {p.stack && (
          <>
            <dt className="text-dim">stack</dt>
            <dd>{p.stack}</dd>
          </>
        )}
        {p.links.map((l) => (
          <div key={l.href} className="contents">
            <dt className="text-dim">{l.label.toLowerCase()}</dt>
            <dd>
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4 decoration-1">
                {l.href.replace(/^https?:\/\//, "")}
              </a>
            </dd>
          </div>
        ))}
      </dl>

      <div className="prose prose-sm sm:prose-base mt-10 max-w-none pb-16">
        <Markdown
          remarkPlugins={[remarkGfm]}
          components={{
            a: ({ href, children }) =>
              href?.startsWith("http") ? (
                <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
              ) : (
                <a href={href}>{children}</a>
              ),
            // eslint-disable-next-line @next/next/no-img-element
            img: ({ src, alt }) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={typeof src === "string" ? src : ""} alt={alt ?? ""} loading="lazy"
                className={typeof src === "string" && src.endsWith(".svg") ? "diagram" : undefined} />
            ),
          }}
        >
          {p.body}
        </Markdown>
      </div>

      {p.group === "work" && (
        <p className="mt-10 border-t border-line pt-4 text-xs text-dim">
          Personal write-up of work I did at Nokia. Not an official Nokia publication; no proprietary
          code or data.
        </p>
      )}
    </article>
  );
}
