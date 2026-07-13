import { Badge } from "@/components/ui/Badge";

/**
 * PageHero — consistent inner-page header: eyebrow + title + lede, over a
 * soft aurora glow. Keeps every footer page on the same visual rhythm.
 */
export function PageHero({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden">
      <div className="aurora pointer-events-none absolute inset-x-0 -top-40 h-80 opacity-50" aria-hidden />
      <div className="container-page relative flex flex-col items-center gap-5 pb-12 text-center md:pb-16">
        <Badge>{eyebrow}</Badge>
        <h1 className="max-w-[18ch] text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-foreground md:text-6xl">
          {title}
        </h1>
        {lede && (
          <p className="max-w-[58ch] text-balance text-base leading-relaxed text-muted md:text-lg">
            {lede}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
