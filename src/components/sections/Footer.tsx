import { Logo } from "@/components/ui/Logo";
import { footer, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative mt-auto border-t border-border pt-16 pb-10">
      <div className="container-page">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-[1.5fr_repeat(3,1fr)]">
          {/* Brand */}
          <div className="col-span-2 flex flex-col gap-4 md:col-span-1">
            <Logo />
            <p className="max-w-[34ch] text-sm leading-relaxed text-muted">
              {footer.blurb}
            </p>
            <div className="mt-2 flex gap-2">
              {footer.social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="flex size-9 items-center justify-center rounded-full glass text-xs font-medium text-muted transition-colors hover:text-foreground"
                  aria-label={s.label}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {footer.columns.map((col) => (
            <nav key={col.title} className="flex flex-col gap-3">
              <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-dim">
                {col.title}
              </h4>
              {col.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-muted transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          ))}
        </div>

        <div className="hairline my-10" />

        <div className="flex flex-col items-center justify-between gap-4 text-sm text-dim sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            {footer.legal.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
