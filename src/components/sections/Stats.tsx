"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { staggerContainer, fadeUp, viewportOnce } from "@/lib/motion";
import { stats } from "@/lib/site";

/** Count-up that animates the numeric part of a stat when it scrolls into view. */
function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const match = value.match(/^(\D*)([\d.]+)(.*)$/);
  const prefix = match?.[1] ?? "";
  const target = match ? parseFloat(match[2]) : 0;
  const rest = match?.[3] ?? "";
  const decimals =
    match && match[2].includes(".") ? match[2].split(".")[1].length : 0;
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setDisplay(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const duration = 1400;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(target * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {prefix}
      {display.toFixed(decimals)}
      {rest}
    </span>
  );
}

export function Stats() {
  return (
    <section className="relative py-20">
      <div className="container-page">
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="card grid grid-cols-2 gap-px overflow-hidden lg:grid-cols-4"
        >
          {stats.items.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              className="flex flex-col items-center gap-2 px-6 py-10 text-center"
            >
              <div className="flex items-baseline gap-1 text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
                <span className="tabular-nums">
                  <CountUp value={stat.value} />
                </span>
                <span className="text-base font-medium text-glow md:text-lg">
                  {stat.suffix}
                </span>
              </div>
              <p className="max-w-[22ch] text-sm leading-relaxed text-muted">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
