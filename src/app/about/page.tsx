import type { Metadata } from "next";
import { PageShell } from "@/components/page/PageShell";
import { PageHero } from "@/components/page/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { about } from "@/lib/pages";

export const metadata: Metadata = {
  title: "About",
  description: about.lede,
};

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero eyebrow={about.eyebrow} title={about.title} lede={about.lede} />

      {/* Stats band */}
      <section className="container-page mt-8">
        <div className="card grid grid-cols-2 gap-px overflow-hidden lg:grid-cols-4">
          {about.stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col items-center gap-1.5 px-6 py-10 text-center"
            >
              <span className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                {s.value}
              </span>
              <span className="text-sm text-muted">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="container-page py-24 md:py-32">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {about.story.map((block) => (
            <div key={block.heading} className="flex flex-col gap-4">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
                {block.heading}
              </h2>
              <p className="max-w-[52ch] text-base leading-relaxed text-muted">
                {block.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="container-page pb-24 md:pb-32">
        <SectionHeading
          eyebrow="What we believe"
          title="The principles behind every decision"
        />
        <Reveal className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {about.values.map((v) => {
            const Icon = v.icon;
            return (
              <RevealItem key={v.title} className="card flex flex-col gap-4 p-6">
                <span className="inline-flex size-11 items-center justify-center rounded-[var(--radius-sm)] glass text-glow">
                  <Icon className="size-5" />
                </span>
                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  {v.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">{v.body}</p>
              </RevealItem>
            );
          })}
        </Reveal>
      </section>

      {/* Team */}
      <section className="container-page pb-24 md:pb-32">
        <SectionHeading eyebrow="The team" title="A small crew, sweating the details" />
        <Reveal className="mt-14 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">
          {about.team.map((m) => (
            <RevealItem key={m.name} className="flex flex-col items-center gap-3 text-center">
              <span className="flex size-20 items-center justify-center rounded-full [background:var(--gradient-brand)] text-lg font-semibold text-white shadow-[var(--shadow-glow)]">
                {m.initials}
              </span>
              <span className="flex flex-col">
                <span className="text-sm font-semibold text-foreground">{m.name}</span>
                <span className="text-xs text-muted">{m.role}</span>
              </span>
            </RevealItem>
          ))}
        </Reveal>
      </section>

      {/* CTA */}
      <section className="container-page pb-24 md:pb-32">
        <div className="card relative overflow-hidden px-6 py-16 text-center md:py-20">
          <div className="aurora absolute inset-0" aria-hidden />
          <div className="relative flex flex-col items-center gap-5">
            <h2 className="max-w-[20ch] text-balance text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
              Want to build with us?
            </h2>
            <p className="max-w-[46ch] text-muted">
              We&apos;re hiring senior people who care about craft and speed in equal measure.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href="/careers" showArrow>
                See open roles
              </Button>
              <Button href="/contact" variant="secondary">
                Get in touch
              </Button>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
