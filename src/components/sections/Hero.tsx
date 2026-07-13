"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useScrollScene } from "@/lib/useScrollScene";
import { createParticleScene } from "@/lib/proceduralScene";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { spring } from "@/lib/motion";
import { hero } from "@/lib/site";
import { cn } from "@/lib/utils";

const cardPosition = [
  "left-6 top-28 md:left-10 lg:left-16",
  "right-6 top-1/2 -translate-y-1/2 md:right-10 lg:right-16",
  "bottom-28 left-8 md:left-16 lg:left-24",
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const visibleKeyRef = useRef("");
  const pointerRef = useRef({ x: 0, y: 0 });
  const [visible, setVisible] = useState<string[]>([]);

  const scene = useMemo(
    () => createParticleScene({ pointer: pointerRef.current }),
    [],
  );

  // Subtle cursor parallax — fed live into the scene via a stable ref object.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const onProgress = useCallback((p: number) => {
    // Fade + lift the hero copy over the first 8% of scroll — direct DOM.
    if (heroTextRef.current) {
      heroTextRef.current.style.opacity = String(Math.max(0, 1 - p / 0.08));
      heroTextRef.current.style.transform = `translateY(${-p * 60}px)`;
    }
    // Annotations: only re-render when the visible set actually changes.
    const next = hero.annotations
      .filter((a) => p >= a.show && p < a.hide)
      .map((a) => a.id);
    const key = next.join(",");
    if (key !== visibleKeyRef.current) {
      visibleKeyRef.current = key;
      setVisible(next);
    }
  }, []);

  useScrollScene({ sectionRef, canvasRef, draw: scene, onProgress });

  return (
    <section ref={sectionRef} id="top" className="scroll-stage relative">
      <div className="sticky-screen overflow-hidden">
        {/* Ambient depth */}
        <div className="aurora absolute inset-0" aria-hidden />
        <div className="bg-grain absolute inset-0" aria-hidden />
        {/* The signature 3D scene */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
          aria-hidden
        />
        {/* Vignette blends the scene into the page */}
        <div
          className="pointer-events-none absolute inset-0 [background:radial-gradient(120%_75%_at_50%_0%,transparent_42%,var(--background)_100%)]"
          aria-hidden
        />

        {/* Hero copy */}
        <div
          ref={heroTextRef}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center will-change-[opacity,transform]"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring.soft, delay: 0.1 }}
          >
            <Badge>{hero.eyebrow}</Badge>
          </motion.div>

          <h1 className="mt-7 max-w-[15ch] text-balance text-5xl font-semibold leading-[1.0] tracking-tight md:text-7xl lg:text-[5.5rem]">
            {hero.title.map((line, i) => (
              <motion.span
                key={line}
                className="block"
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...spring.soft, delay: 0.16 + i * 0.08 }}
              >
                {i === 1 ? (
                  <span className="text-gradient-brand">{line}</span>
                ) : (
                  line
                )}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring.soft, delay: 0.42 }}
            className="mt-6 max-w-[52ch] text-balance text-base leading-relaxed text-muted md:text-lg"
          >
            {hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring.soft, delay: 0.52 }}
            className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
          >
            <MagneticButton>
              <Button href={hero.primary.href} size="lg" showArrow>
                {hero.primary.label}
              </Button>
            </MagneticButton>
            <Button href={hero.secondary.href} size="lg" variant="secondary">
              {hero.secondary.label}
            </Button>
          </motion.div>

          {/* Scroll hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="absolute bottom-10 flex flex-col items-center gap-2 text-dim"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.3em]">
              Scroll
            </span>
            <motion.span
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown className="size-4" />
            </motion.span>
          </motion.div>
        </div>

        {/* Annotation cards over the scene */}
        {hero.annotations.map((a, i) => (
          <div
            key={a.id}
            className={cn(
              "pointer-events-none absolute z-20 hidden w-64 transition-all duration-500 ease-[var(--ease-out-quint)] md:block",
              cardPosition[i],
              visible.includes(a.id)
                ? "translate-y-0 opacity-100 blur-0"
                : "translate-y-4 opacity-0 blur-sm",
            )}
          >
            <div className="glass-strong rounded-[var(--radius)] p-5 text-left shadow-[var(--shadow-lg)]">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-glow">
                {a.kicker}
              </span>
              <p className="mt-2 text-[15px] font-semibold tracking-tight text-foreground">
                {a.title}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {a.body}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
