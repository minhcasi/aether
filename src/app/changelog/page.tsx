import type { Metadata } from "next";
import { PageShell } from "@/components/page/PageShell";
import { PageHero } from "@/components/page/PageHero";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { changelog } from "@/lib/pages";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Changelog",
  description: changelog.lede,
};

const tagTone: Record<string, string> = {
  Feature: "text-glow",
  Fix: "text-warning",
  Improvement: "text-success",
};

export default function ChangelogPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow={changelog.eyebrow}
        title={changelog.title}
        lede={changelog.lede}
      />

      <section className="container-page pb-24 pt-8 md:pb-32">
        <div className="mx-auto max-w-3xl">
          <Reveal className="flex flex-col">
            {changelog.releases.map((rel, i) => (
              <RevealItem key={rel.version}>
                <div className="relative grid grid-cols-[auto_1fr] gap-6 pb-12">
                  {/* Timeline rail */}
                  <div className="flex flex-col items-center">
                    <span className="mt-1 grid size-3.5 place-items-center rounded-full [background:var(--gradient-brand)] shadow-[var(--shadow-glow)]" />
                    {i < changelog.releases.length - 1 && (
                      <span className="mt-1 w-px flex-1 bg-[var(--border-strong)]" />
                    )}
                  </div>

                  {/* Entry */}
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full glass px-2.5 py-1 font-mono text-xs font-semibold text-foreground">
                        v{rel.version}
                      </span>
                      <span
                        className={cn(
                          "font-mono text-[11px] uppercase tracking-[0.18em]",
                          tagTone[rel.tag] ?? "text-glow",
                        )}
                      >
                        {rel.tag}
                      </span>
                      <span className="text-sm text-dim">{rel.date}</span>
                    </div>
                    <h2 className="text-xl font-semibold tracking-tight text-foreground">
                      {rel.title}
                    </h2>
                    <ul className="flex flex-col gap-2">
                      {rel.items.map((item) => (
                        <li
                          key={item}
                          className="flex gap-3 text-sm leading-relaxed text-muted"
                        >
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--glow)]" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
