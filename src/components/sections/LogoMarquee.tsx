import { Marquee } from "@/components/ui/Marquee";
import { marquee } from "@/lib/site";

export function LogoMarquee() {
  return (
    <section className="relative border-y border-border py-12">
      <div className="container-page flex flex-col items-center gap-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-dim">
          {marquee.label}
        </p>
        <Marquee duration="38s" className="max-w-full">
          {marquee.logos.map((logo) => (
            <span
              key={logo}
              className="mx-8 select-none text-xl font-semibold tracking-tight text-muted/70 transition-colors duration-300 hover:text-foreground md:mx-12 md:text-2xl"
            >
              {logo}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
