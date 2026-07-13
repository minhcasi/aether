import type { Metadata } from "next";
import { ArrowUpRight, Search } from "lucide-react";
import { PageShell } from "@/components/page/PageShell";
import { PageHero } from "@/components/page/PageHero";
import { docs } from "@/lib/pages";

export const metadata: Metadata = {
  title: "Docs",
  description: docs.lede,
};

export default function DocsPage() {
  return (
    <PageShell>
      <PageHero eyebrow={docs.eyebrow} title={docs.title} lede={docs.lede}>
        <div className="mt-4 flex w-full max-w-md items-center gap-3 rounded-[var(--radius-pill)] glass px-4 py-3">
          <Search className="size-4 text-muted" />
          <span className="text-sm text-dim">Search the docs…</span>
          <kbd className="ml-auto rounded bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-muted">
            ⌘K
          </kbd>
        </div>
      </PageHero>

      <section className="container-page pb-24 pt-8 md:pb-32">
        <div className="grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-12">
          {/* Sidebar */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <nav className="flex flex-col gap-6">
              {docs.sidebar.map((group) => (
                <div key={group.group} className="flex flex-col gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-dim">
                    {group.group}
                  </span>
                  {group.items.map((item, i) => (
                    <a
                      key={item}
                      href="#"
                      className={`text-sm transition-colors hover:text-foreground ${
                        group.group === "Getting started" && i === 0
                          ? "text-glow"
                          : "text-muted"
                      }`}
                    >
                      {item}
                    </a>
                  ))}
                </div>
              ))}
            </nav>
          </aside>

          {/* Content */}
          <div className="flex flex-col">
            <article className="flex flex-col gap-5">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-glow">
                Getting started
              </span>
              <h2 className="text-3xl font-semibold tracking-tight text-foreground">
                Introduction
              </h2>
              <p className="max-w-[62ch] text-base leading-relaxed text-muted">
                Aether is a production-ready kit for premium, scroll-driven 3D
                websites. The signature effect is a pinned canvas that scrubs a
                scene as you scroll — it looks like real-time 3D but runs as fast
                as an image. Everything is token-driven, so you can reskin the
                whole site by editing a handful of files.
              </p>
              <p className="max-w-[62ch] text-base leading-relaxed text-muted">
                These docs walk you from a fresh clone to a production deploy.
                Start with the quickstart, then explore the scroll engine and the
                component library.
              </p>
            </article>

            {/* Quick links */}
            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {docs.cards.map((c) => {
                const Icon = c.icon;
                return (
                  <a
                    key={c.title}
                    href="#"
                    className="group card flex flex-col gap-3 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lg)]"
                  >
                    <span className="inline-flex size-10 items-center justify-center rounded-[var(--radius-sm)] glass text-glow">
                      <Icon className="size-5" />
                    </span>
                    <span className="flex items-center gap-1 text-base font-semibold tracking-tight text-foreground">
                      {c.title}
                      <ArrowUpRight className="size-4 text-glow transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                    <p className="text-sm leading-relaxed text-muted">{c.body}</p>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
