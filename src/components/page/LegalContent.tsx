import type { LegalSection } from "@/lib/pages";

/** Shared renderer for legal prose pages (Privacy, Terms). */
export function LegalContent({
  updated,
  intro,
  sections,
}: {
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <section className="container-page pb-24 pt-8 md:pb-32">
      <div className="mx-auto max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-dim">
          {updated}
        </p>
        <p className="mt-5 text-base leading-relaxed text-muted">{intro}</p>

        <div className="hairline my-10" />

        <div className="flex flex-col gap-10">
          {sections.map((s, i) => (
            <div key={s.heading} className="flex flex-col gap-3">
              <h2 className="flex items-baseline gap-3 text-xl font-semibold tracking-tight text-foreground">
                <span className="font-mono text-sm text-glow">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {s.heading}
              </h2>
              {s.body.map((p) => (
                <p key={p} className="max-w-[64ch] text-sm leading-relaxed text-muted">
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
