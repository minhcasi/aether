"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { features } from "@/lib/site";
import { cn } from "@/lib/utils";

// Asymmetric bento: a 2x2 hero cell, a wide cell, two small cells, two wide.
const layout = [
  "md:col-span-2 lg:col-span-2 lg:row-span-2",
  "md:col-span-2 lg:col-span-2",
  "lg:col-span-1",
  "lg:col-span-1",
  "md:col-span-1 lg:col-span-2",
  "md:col-span-1 lg:col-span-2",
];

export function BentoFeatures() {
  return (
    <section id="features" className="relative py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow={features.eyebrow}
          title={features.title}
          subtitle={features.subtitle}
        />

        <motion.div
          variants={staggerContainer(0.07)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid auto-rows-[minmax(180px,1fr)] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4"
        >
          {features.items.map((feature, i) => {
            const Icon = feature.icon;
            const isHero = i === 0;
            return (
              <motion.div
                key={feature.title}
                variants={fadeUp}
                className={cn("min-h-0", layout[i])}
              >
                <TiltCard
                  className={cn(
                    "flex h-full flex-col p-6 md:p-7",
                    isHero && "justify-between",
                  )}
                  intensity={isHero ? 6 : 9}
                >
                  {isHero && (
                    <div
                      className="pointer-events-none relative mb-6 h-40 w-full overflow-hidden rounded-[var(--radius)]"
                      aria-hidden
                    >
                      <div className="aurora absolute inset-0" />
                      <div className="absolute left-1/2 top-1/2 size-32 -translate-x-1/2 -translate-y-1/2 rounded-full [background:var(--gradient-glow)] opacity-30 blur-2xl" />
                      <div className="animate-spin-slow absolute left-1/2 top-1/2 size-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--border-strong)]" />
                      <div
                        className="animate-spin-slow absolute left-1/2 top-1/2 size-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--glass-border)]"
                        style={{ "--spin-duration": "18s" } as React.CSSProperties}
                      />
                    </div>
                  )}
                  <div>
                    <span className="inline-flex size-11 items-center justify-center rounded-[var(--radius-sm)] glass text-glow">
                      <Icon className="size-5" />
                    </span>
                    <h3
                      className={cn(
                        "mt-4 font-semibold tracking-tight text-foreground",
                        isHero ? "text-2xl" : "text-lg",
                      )}
                    >
                      {feature.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-2 text-sm leading-relaxed text-muted",
                        isHero && "max-w-[42ch] md:text-base",
                      )}
                    >
                      {feature.body}
                    </p>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
