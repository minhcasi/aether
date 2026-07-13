import type { Metadata } from "next";
import { ArrowUpRight, MapPin } from "lucide-react";
import { PageShell } from "@/components/page/PageShell";
import { PageHero } from "@/components/page/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { careers } from "@/lib/pages";

export const metadata: Metadata = {
  title: "Careers",
  description: careers.lede,
};

export default function CareersPage() {
  return (
    <PageShell>
      <PageHero eyebrow={careers.eyebrow} title={careers.title} lede={careers.lede} />

      {/* Perks */}
      <section className="container-page py-20 md:py-24">
        <Reveal className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {careers.perks.map((p) => {
            const Icon = p.icon;
            return (
              <RevealItem key={p.title} className="card flex flex-col gap-4 p-6">
                <span className="inline-flex size-11 items-center justify-center rounded-[var(--radius-sm)] glass text-glow">
                  <Icon className="size-5" />
                </span>
                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  {p.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">{p.body}</p>
              </RevealItem>
            );
          })}
        </Reveal>
      </section>

      {/* Open roles */}
      <section className="container-page pb-24 md:pb-32">
        <SectionHeading eyebrow="Open roles" title="Find your seat" align="left" />
        <div className="mt-10 flex flex-col gap-3">
          {careers.roles.map((role) => (
            <a
              key={role.title}
              href="#"
              className="group card flex flex-col gap-3 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-lg)] sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex flex-col gap-1">
                <span className="text-lg font-semibold tracking-tight text-foreground">
                  {role.title}
                </span>
                <span className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
                  <span>{role.team}</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="size-3.5" />
                    {role.location}
                  </span>
                </span>
              </div>
              <span className="flex items-center gap-3">
                <span className="rounded-full glass px-3 py-1 text-xs text-muted">
                  {role.type}
                </span>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-foreground">
                  Apply
                  <ArrowUpRight className="size-4 text-glow transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </span>
            </a>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-muted">
          Don&apos;t see your role?{" "}
          <a href="/contact" className="text-foreground underline-offset-4 hover:underline">
            Tell us what you do best.
          </a>
        </p>
      </section>
    </PageShell>
  );
}
