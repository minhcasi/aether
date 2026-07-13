"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Play, SkipBack, SkipForward, Zap } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { showcase } from "@/lib/site";
import { cn } from "@/lib/utils";

/* ============================================================================
   Bespoke per-case UI illustrations. Each reads as a real product surface —
   not a wireframe — and stays on-brand (blue -> cyan, glass, subtle motion).
   ========================================================================== */

const EQ = [0.4, 0.7, 0.5, 0.92, 0.6, 0.82, 0.46, 0.74, 0.56, 0.86];

function AudioMock() {
  return (
    <div className="glass-strong w-[290px] rounded-[var(--radius-lg)] p-5 shadow-[var(--shadow-lg)] sm:w-[320px]">
      <div className="flex items-center gap-4">
        <div className="relative size-16 shrink-0 overflow-hidden rounded-[var(--radius)] [background:var(--gradient-brand)]">
          <div className="absolute inset-0 grid place-items-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="size-9 rounded-full border-2 border-white/50"
            />
            <div className="absolute size-2.5 rounded-full bg-white" />
          </div>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-glow">
            Now playing
          </span>
          <span className="text-[15px] font-semibold text-foreground">
            Resonance
          </span>
          <span className="text-xs text-muted">Halo · Spatial Mix</span>
        </div>
      </div>

      {/* Equalizer */}
      <div className="mt-4 flex h-9 items-end gap-1">
        {EQ.map((base, i) => (
          <motion.span
            key={i}
            className="flex-1 rounded-full [background:var(--gradient-glow)]"
            animate={{
              height: [
                `${base * 38}%`,
                `${Math.min(100, base * 120)}%`,
                `${base * 52}%`,
              ],
            }}
            transition={{
              duration: 1.3 + (i % 3) * 0.3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.07,
            }}
          />
        ))}
      </div>

      {/* Progress */}
      <div className="mt-4 flex items-center gap-3">
        <span className="font-mono text-[10px] text-muted">1:24</span>
        <div className="relative h-1 flex-1 rounded-full bg-white/10">
          <div className="absolute inset-y-0 left-0 w-[42%] rounded-full [background:var(--gradient-glow)]" />
          <div className="absolute left-[42%] top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[var(--shadow-sm)]" />
        </div>
        <span className="font-mono text-[10px] text-muted">3:08</span>
      </div>

      {/* Controls */}
      <div className="mt-4 flex items-center justify-center gap-6 text-foreground">
        <SkipBack className="size-4 fill-current" />
        <span className="grid size-10 place-items-center rounded-full [background:var(--gradient-brand)] text-white shadow-[var(--shadow-glow)]">
          <Play className="size-4 translate-x-px fill-current" />
        </span>
        <SkipForward className="size-4 fill-current" />
      </div>
    </div>
  );
}

function PortfolioMock() {
  return (
    <div className="glass-strong w-[300px] rounded-[var(--radius-lg)] p-4 shadow-[var(--shadow-lg)] sm:w-[330px]">
      <div className="flex items-center justify-between px-1">
        <span className="text-[15px] font-semibold text-foreground">
          Selected Works
        </span>
        <span className="font-mono text-[10px] tracking-[0.2em] text-glow">
          FORM&amp;CO
        </span>
      </div>

      <div className="mt-3 grid h-40 grid-cols-3 grid-rows-2 gap-2">
        {/* Hero plate — architectural facade with lit windows */}
        <div className="relative col-span-2 row-span-2 overflow-hidden rounded-[var(--radius-sm)] [background:linear-gradient(150deg,#1d4ed8_0%,#0b1f4d_55%,#08080c_100%)]">
          <div className="absolute inset-3 grid grid-cols-4 grid-rows-3 gap-1.5">
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.span
                key={i}
                className="rounded-[2px] bg-cyan-300/40"
                animate={{ opacity: [0.12, 0.65, 0.12] }}
                transition={{
                  duration: 3.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: (i % 5) * 0.35,
                }}
              />
            ))}
          </div>
          <div className="absolute inset-x-0 bottom-0 h-1/3 [background:linear-gradient(to_top,rgba(8,8,12,0.7),transparent)]" />
        </div>
        {/* Two thumbnails */}
        <div className="overflow-hidden rounded-[var(--radius-sm)] [background:linear-gradient(135deg,#22d3ee,#1d4ed8)]" />
        <div className="relative overflow-hidden rounded-[var(--radius-sm)] [background:linear-gradient(135deg,#2a2a38,#101018)]">
          <div className="absolute inset-0 grid place-items-center">
            <ArrowUpRight className="size-4 text-glow" />
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between px-1">
        <span className="text-xs text-muted">Skyline Pavilion · 2024</span>
        <span className="font-mono text-[10px] text-muted">01 / 12</span>
      </div>
    </div>
  );
}

function EvMock() {
  const R = 42;
  const C = 2 * Math.PI * R;
  return (
    <div className="glass-strong w-[300px] rounded-[var(--radius-lg)] p-5 shadow-[var(--shadow-lg)] sm:w-[330px]">
      <div className="flex items-center justify-between">
        <span className="text-[15px] font-semibold text-foreground">
          Northwind EV
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-glow">
          <Zap className="size-3 fill-current" /> Charging
        </span>
      </div>

      <div className="mt-4 flex items-center gap-5">
        {/* Battery gauge */}
        <div className="relative size-24 shrink-0">
          <svg viewBox="0 0 100 100" className="size-24 -rotate-90">
            <circle
              cx="50"
              cy="50"
              r={R}
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="8"
            />
            <motion.circle
              cx="50"
              cy="50"
              r={R}
              fill="none"
              stroke="url(#ev-gauge)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={C}
              initial={{ strokeDashoffset: C }}
              whileInView={{ strokeDashoffset: C * (1 - 0.82) }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            />
            <defs>
              <linearGradient id="ev-gauge" x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#2f80ff" />
                <stop offset="1" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 grid place-items-center">
            <div className="text-center">
              <div className="text-xl font-semibold text-foreground">
                82<span className="text-xs text-muted">%</span>
              </div>
              <div className="font-mono text-[8px] uppercase tracking-[0.18em] text-muted">
                Battery
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="flex flex-1 flex-col gap-3">
          <div>
            <div className="text-lg font-semibold text-foreground">
              412<span className="ml-1 text-xs text-muted">mi</span>
            </div>
            <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
              Range
            </div>
          </div>
          <div>
            <div className="text-lg font-semibold text-foreground">
              3.4<span className="ml-1 text-xs text-muted">s</span>
            </div>
            <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
              0–60 mph
            </div>
          </div>
        </div>
      </div>

      {/* Torque curve */}
      <div className="mt-4">
        <div className="mb-1 flex justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
          <span>Torque</span>
          <span className="text-glow">640 Nm</span>
        </div>
        <svg
          viewBox="0 0 240 48"
          className="h-10 w-full"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M0,42 C46,40 64,12 104,9 C150,6 168,30 240,14"
            fill="none"
            stroke="url(#ev-line)"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: "easeOut" }}
          />
          <defs>
            <linearGradient id="ev-line" x1="0" y1="0" x2="1" y2="0">
              <stop stopColor="#2f80ff" />
              <stop offset="1" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function ShowcaseArt({ kind }: { kind: "audio" | "portfolio" | "ev" }) {
  if (kind === "audio") return <AudioMock />;
  if (kind === "portfolio") return <PortfolioMock />;
  return <EvMock />;
}

function ShowcaseRow({
  item,
  index,
}: {
  item: (typeof showcase.items)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  // Layered parallax: glow, card, and floating chip drift at different rates.
  const yBack = useTransform(scrollYProgress, [0, 1], [70, -70]);
  const yMid = useTransform(scrollYProgress, [0, 1], [28, -28]);
  const yFront = useTransform(scrollYProgress, [0, 1], [-10, 24]);
  const reversed = index % 2 === 1;

  return (
    <div
      ref={ref}
      className={cn(
        "grid items-center gap-10 lg:grid-cols-2 lg:gap-16",
        reversed && "lg:[direction:rtl]",
      )}
    >
      {/* Visual */}
      <div className="relative flex h-[340px] w-full items-center justify-center [direction:ltr] md:h-[400px]">
        {/* Back glow */}
        <motion.div
          style={{ y: yBack }}
          className="absolute h-64 w-72 rounded-[var(--radius-xl)] [background:var(--gradient-brand)] opacity-25 blur-[60px] md:w-96"
        />
        {/* Bespoke UI illustration */}
        <motion.div
          style={{ y: yMid }}
          className="relative will-change-transform"
        >
          <ShowcaseArt kind={item.kind} />
        </motion.div>
        {/* Floating metric chip */}
        <motion.div
          style={{ y: yFront }}
          className="glass-strong absolute bottom-4 right-2 flex flex-col gap-0.5 rounded-[var(--radius)] px-4 py-3 shadow-[var(--shadow-lg)] md:right-0"
        >
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-glow">
            {item.tag}
          </span>
          <span className="text-base font-semibold tracking-tight text-foreground">
            {item.metric}
          </span>
        </motion.div>
      </div>


      {/* Copy */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="[direction:ltr]"
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-glow">
          {item.tag}
        </span>
        <h3 className="mt-3 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          {item.title}
        </h3>
        <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-muted">
          {item.body}
        </p>
        <a
          href="#"
          className="group mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-foreground"
        >
          View case study
          <ArrowUpRight className="size-4 text-glow transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </motion.div>
    </div>
  );
}

export function ParallaxShowcase() {
  return (
    <section id="showcase" className="relative py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow={showcase.eyebrow}
          title={showcase.title}
          subtitle={showcase.subtitle}
        />
        <div className="mt-20 flex flex-col gap-24 md:gap-32">
          {showcase.items.map((item, i) => (
            <ShowcaseRow key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
