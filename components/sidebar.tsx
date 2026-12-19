"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

const nav = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects/" },
  { label: "Archive", href: "/archive/" },
];

export function Sidebar() {
  const pathname = usePathname();
  const active = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, ""));

  return (
    <aside className="py-8 text-sm md:sticky md:top-0 md:h-screen md:py-12">
      <Link href="/" className="flex items-center gap-2.5 text-fg hover:text-accent">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/notion-face.png" alt="" width={28} height={28} className="rounded-full" />
        <span className="font-medium">{site.name}</span>
      </Link>

      <nav className="mt-6 flex gap-5 md:mt-10 md:flex-col md:gap-2">
        {nav.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            className={active(n.href) ? "text-accent" : "text-dim hover:text-fg"}
          >
            {n.label}
          </Link>
        ))}
        {site.links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-dim hover:text-fg"
          >
            {l.label} <span aria-hidden>↗</span>
          </a>
        ))}
      </nav>
    </aside>
  );
}
