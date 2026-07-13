import type { Metadata } from "next";
import { PageShell } from "@/components/page/PageShell";
import { PageHero } from "@/components/page/PageHero";
import { ContactForm } from "@/components/page/ContactForm";
import { contact } from "@/lib/pages";

export const metadata: Metadata = {
  title: "Contact",
  description: contact.lede,
};

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero eyebrow={contact.eyebrow} title={contact.title} lede={contact.lede} />

      <section className="container-page pb-24 pt-8 md:pb-32">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
          {/* Methods */}
          <div className="flex flex-col gap-4">
            {contact.methods.map((m) => {
              const Icon = m.icon;
              return (
                <a
                  key={m.title}
                  href={m.href}
                  className="group glass flex items-center gap-4 rounded-[var(--radius-lg)] p-5 transition-colors hover:bg-[var(--glass-bg-strong)]"
                >
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] glass-strong text-glow">
                    <Icon className="size-5" />
                  </span>
                  <span className="flex flex-col">
                    <span className="text-sm font-semibold text-foreground">
                      {m.title}
                    </span>
                    <span className="text-sm text-muted">{m.value}</span>
                  </span>
                </a>
              );
            })}

            <div className="card mt-2 flex flex-col gap-2 p-5">
              <span className="text-sm font-semibold text-foreground">
                Office hours
              </span>
              <span className="text-sm leading-relaxed text-muted">
                Monday–Friday, 9:00–18:00 CET. We&apos;re remote-first, so expect a
                reply from wherever the sun happens to be up.
              </span>
            </div>
          </div>

          {/* Form */}
          <ContactForm />
        </div>
      </section>
    </PageShell>
  );
}
