import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/page/PageShell";
import { PageHero } from "@/components/page/PageHero";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { templates } from "@/lib/pages";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Templates",
  description: templates.lede,
};

export default function TemplatesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow={templates.eyebrow}
        title={templates.title}
        lede={templates.lede}
      >
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {templates.filters.map((f, i) => (
            <span
              key={f}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-sm transition-colors",
                i === 0
                  ? "[background:var(--gradient-brand)] text-white"
                  : "glass text-muted",
              )}
            >
              {f}
            </span>
          ))}
        </div>
      </PageHero>

      <section className="container-page pb-24 pt-8 md:pb-32">
        <Reveal className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {templates.items.map((t) => (
            <RevealItem key={t.name}>
              <a
                href="#"
                className="group card flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lg)]"
              >
                {/* Preview */}
                <div
                  className={cn(
                    "relative h-44 overflow-hidden bg-gradient-to-br",
                    t.tone,
                  )}
                >
                  <div className="aurora absolute inset-0 opacity-40" aria-hidden />
                  {/* Faux browser chrome */}
                  <div className="absolute inset-x-4 top-4 flex h-7 items-center gap-1.5 rounded-t-[var(--radius-sm)] bg-black/30 px-3 backdrop-blur-sm">
                    <span className="size-2 rounded-full bg-white/40" />
                    <span className="size-2 rounded-full bg-white/40" />
                    <span className="size-2 rounded-full bg-white/40" />
                  </div>
                  <div className="absolute inset-x-4 bottom-0 top-11 rounded-t-[var(--radius-sm)] bg-black/20 p-3 backdrop-blur-sm">
                    <div className="h-2 w-1/2 rounded-full bg-white/30" />
                    <div className="mt-2 h-2 w-2/3 rounded-full bg-white/15" />
                    <div className="mt-4 flex gap-2">
                      <div className="h-6 w-16 rounded-full bg-white/25" />
                      <div className="h-6 w-12 rounded-full bg-white/10" />
                    </div>
                  </div>
                  {t.badge && (
                    <span className="absolute right-4 top-4 rounded-full glass-strong px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-glow">
                      {t.badge}
                    </span>
                  )}
                </div>

                {/* Meta */}
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-base font-semibold tracking-tight text-foreground">
                      {t.name}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-glow">
                      {t.category}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-muted">{t.blurb}</p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-medium text-foreground">
                    Use template
                    <ArrowUpRight className="size-4 text-glow transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </a>
            </RevealItem>
          ))}
        </Reveal>
      </section>
    </PageShell>
  );
}
