"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { process } from "@/lib/site";

export function ProcessSteps() {
  return (
    <section id="process" className="relative py-24 md:py-32">
      <div className="container-page">
        <SectionHeading eyebrow={process.eyebrow} title={process.title} />

        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="relative mt-16 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-5"
        >
          {/* Connector line behind the cards (desktop) */}
          <div
            className="absolute left-0 right-0 top-[58px] hidden md:block"
            aria-hidden
          >
            <div className="hairline mx-[16%]" />
          </div>

          {process.steps.map((step) => (
            <motion.div
              key={step.no}
              variants={fadeUp}
              className="card relative flex flex-col gap-4 p-7"
            >
              <div className="flex items-center gap-4">
                <span className="relative z-10 inline-flex size-12 items-center justify-center rounded-full glass-strong font-mono text-sm font-semibold text-glow">
                  {step.no}
                </span>
                <div className="h-px flex-1 bg-[var(--border)]" />
              </div>
              <h3 className="text-xl font-semibold tracking-tight text-foreground">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted">{step.body}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
