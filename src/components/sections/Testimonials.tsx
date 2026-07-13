"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { testimonials } from "@/lib/site";

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);
}

export function Testimonials() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow={testimonials.eyebrow}
          title={testimonials.title}
        />

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          {testimonials.items.map((t) => (
            <motion.figure
              key={t.name}
              variants={fadeUp}
              className="card flex flex-col gap-6 p-7"
            >
              <span
                className="font-serif text-5xl leading-none text-glow/60"
                aria-hidden
              >
                &ldquo;
              </span>
              <blockquote className="text-[15px] leading-relaxed text-foreground/90">
                {t.quote}
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full [background:var(--gradient-brand)] text-xs font-semibold text-white">
                  {initials(t.name)}
                </span>
                <span className="flex flex-col">
                  <span className="text-sm font-semibold text-foreground">
                    {t.name}
                  </span>
                  <span className="text-xs text-muted">{t.role}</span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
