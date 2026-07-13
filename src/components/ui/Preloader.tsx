"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ease } from "@/lib/motion";

/**
 * Preloader — full-bleed overlay with a real progress bar. Used by the
 * image-sequence engine so the first scroll never lands on a blank canvas.
 */
export function Preloader({
  progress,
  label = "Compositing scene",
  show,
}: {
  progress: number;
  label?: string;
  show: boolean;
}) {
  const pct = Math.round(progress * 100);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: ease.outQuint }}
          className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-5 bg-background"
        >
          <div className="aurora absolute inset-0 opacity-40" aria-hidden />
          <span className="relative font-mono text-[11px] uppercase tracking-[0.3em] text-muted">
            {label}
          </span>
          <div className="relative h-px w-56 overflow-hidden bg-[var(--border-strong)]">
            <motion.div
              className="absolute inset-y-0 left-0 [background:var(--gradient-glow)]"
              style={{ width: `${pct}%` }}
              transition={{ ease: "linear" }}
            />
          </div>
          <span className="relative font-mono text-xs tabular-nums text-foreground">
            {pct}%
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
