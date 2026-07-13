"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import { pricing } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow={pricing.eyebrow}
          title={pricing.title}
          subtitle={pricing.subtitle}
        />

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-3"
        >
          {pricing.plans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={fadeUp}
              className={cn(
                "relative flex flex-col rounded-[var(--radius-lg)] p-7",
                plan.featured
                  ? "card accent-ring lg:-mt-4 lg:mb-4"
                  : "glass",
              )}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-[var(--radius-pill)] [background:var(--gradient-brand)] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white shadow-[var(--shadow-glow)]">
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                {plan.name}
              </h3>
              <p className="mt-1 text-sm text-muted">{plan.blurb}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-semibold tracking-tight text-foreground">
                  {plan.price}
                </span>
                {plan.cadence && (
                  <span className="text-sm text-muted">{plan.cadence}</span>
                )}
              </div>

              <ul className="mt-7 flex flex-col gap-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm text-foreground/85"
                  >
                    <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full glass text-glow">
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-2">
                <Button
                  href="#cta"
                  variant={plan.featured ? "primary" : "secondary"}
                  className="w-full"
                  showArrow={plan.featured}
                >
                  {plan.cta}
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
