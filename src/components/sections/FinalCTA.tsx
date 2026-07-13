"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { finalCta } from "@/lib/site";

export function FinalCTA() {
  return (
    <section id="cta" className="relative py-24 md:py-32">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[var(--radius-xl)] border border-border px-6 py-20 text-center md:py-28">
          {/* Ambient glow */}
          <div className="aurora absolute inset-0" aria-hidden />
          <div className="bg-grain absolute inset-0" aria-hidden />
          <div
            className="absolute left-1/2 top-1/2 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full [background:var(--gradient-glow)] opacity-20 blur-[100px]"
            aria-hidden
          />

          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="relative flex flex-col items-center gap-6"
          >
            <motion.div variants={fadeUp}>
              <Badge>{finalCta.eyebrow}</Badge>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="max-w-[20ch] text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-foreground md:text-6xl"
            >
              {finalCta.title}
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="max-w-[52ch] text-balance text-base leading-relaxed text-muted md:text-lg"
            >
              {finalCta.subtitle}
            </motion.p>
            <motion.div
              variants={fadeUp}
              className="mt-4 flex flex-col items-center gap-3 sm:flex-row"
            >
              <MagneticButton>
                <Button href={finalCta.primary.href} size="lg" showArrow>
                  {finalCta.primary.label}
                </Button>
              </MagneticButton>
              <Button
                href={finalCta.secondary.href}
                size="lg"
                variant="secondary"
              >
                {finalCta.secondary.label}
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
