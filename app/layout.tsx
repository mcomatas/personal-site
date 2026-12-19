import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Sidebar } from "@/components/sidebar";
import { site } from "@/lib/site";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}`, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: { title: site.name, description: site.description, url: site.url, type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="min-h-screen font-sans antialiased">
        <div className="mx-auto max-w-3xl px-6 md:grid md:grid-cols-[10rem_1fr] md:gap-12">
          <Sidebar />
          <div className="flex min-h-screen min-w-0 flex-col">
            <main className="flex-1 pb-16 md:pt-12">{children}</main>
            <footer className="border-t border-line py-6 font-mono text-xs text-dim">
              {site.domain} · © {new Date().getFullYear()}
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}
