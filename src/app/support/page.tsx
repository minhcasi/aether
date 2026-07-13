import type { Metadata } from "next";
import { ArrowUpRight, Plus, Search } from "lucide-react";
import { PageShell } from "@/components/page/PageShell";
import { PageHero } from "@/components/page/PageHero";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { support } from "@/lib/pages";

export const metadata: Metadata = {
  title: "Support",
  description: support.lede,
};

export default function SupportPage() {
  return (
    <PageShell>
      <PageHero eyebrow={support.eyebrow} title={support.title} lede={support.lede}>
        <div className="mt-4 flex w-full max-w-lg items-center gap-3 rounded-[var(--radius-pill)] glass px-4 py-3.5">
          <Search className="size-4 text-muted" />
          <span className="text-sm text-dim">Search for help…</span>
        </div>
      </PageHero>

      {/* Categories */}
      <section className="container-page py-16 md:py-20">
        <Reveal className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {support.categories.map((c) => {
            const Icon = c.icon;
            return (
              <RevealItem key={c.title}>
                <a
                  href="#"
                  className="group card flex h-full flex-col gap-3 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lg)]"
                >
                  <span className="inline-flex size-11 items-center justify-center rounded-[var(--radius-sm)] glass text-glow">
                    <Icon className="size-5" />
                  </span>
                  <span className="flex items-center gap-1 text-base font-semibold tracking-tight text-foreground">
                    {c.title}
                    <ArrowUpRight className="size-4 text-glow opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </span>
                  <p className="text-sm leading-relaxed text-muted">{c.body}</p>
                </a>
              </RevealItem>
            );
          })}
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="container-page pb-20">
        <h2 className="mb-8 text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
          Common questions
        </h2>
        <div className="flex flex-col">
          {support.faqs.map((f) => (
            <details
              key={f.q}
              className="group border-b border-border [&_svg]:open:rotate-45"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 py-6 text-left text-base font-medium text-foreground marker:content-none [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full glass text-glow">
                  <Plus className="size-4 transition-transform duration-300" />
                </span>
              </summary>
              <p className="max-w-[64ch] pb-6 text-sm leading-relaxed text-muted">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Still need help */}
      <section className="container-page pb-24 md:pb-32">
        <div className="card relative overflow-hidden px-6 py-14 text-center">
          <div className="aurora absolute inset-0" aria-hidden />
          <div className="relative flex flex-col items-center gap-4">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
              Still stuck?
            </h2>
            <p className="max-w-[44ch] text-sm leading-relaxed text-muted">
              Reach a human on the team. Most tickets get a first reply within a
              few hours.
            </p>
            <Button href="/contact" showArrow>
              Contact support
            </Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
