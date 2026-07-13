import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/page/PageShell";
import { PageHero } from "@/components/page/PageHero";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { community } from "@/lib/pages";

export const metadata: Metadata = {
  title: "Community",
  description: community.lede,
};

export default function CommunityPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow={community.eyebrow}
        title={community.title}
        lede={community.lede}
      />

      {/* Stats */}
      <section className="container-page pt-8">
        <div className="card grid grid-cols-3 gap-px overflow-hidden">
          {community.stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col items-center gap-1.5 px-4 py-8 text-center"
            >
              <span className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
                {s.value}
              </span>
              <span className="text-xs text-muted md:text-sm">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Channels */}
      <section className="container-page py-20 md:py-24">
        <Reveal className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {community.channels.map((c) => {
            const Icon = c.icon;
            return (
              <RevealItem key={c.title}>
                <a
                  href={c.href}
                  className="group card flex h-full flex-col gap-4 p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lg)]"
                >
                  <span className="inline-flex size-12 items-center justify-center rounded-[var(--radius-sm)] glass text-glow">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="text-xl font-semibold tracking-tight text-foreground">
                    {c.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">{c.body}</p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-medium text-foreground">
                    {c.cta}
                    <ArrowUpRight className="size-4 text-glow transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              </RevealItem>
            );
          })}
        </Reveal>
      </section>

      {/* Code of conduct strip */}
      <section className="container-page pb-24 md:pb-32">
        <div className="card flex flex-col items-center gap-3 px-6 py-12 text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Be a good human
          </h2>
          <p className="max-w-[52ch] text-sm leading-relaxed text-muted">
            Our community runs on curiosity and respect. Help newcomers, credit
            others&apos; work, and keep it kind. Read the full code of conduct
            before you post.
          </p>
          <a
            href="#"
            className="mt-2 text-sm text-glow underline-offset-4 hover:underline"
          >
            Read the code of conduct
          </a>
        </div>
      </section>
    </PageShell>
  );
}
