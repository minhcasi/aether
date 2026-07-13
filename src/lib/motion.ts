import type { Variants, Transition } from "framer-motion";

/* ============================================================================
   MOTION PRESETS — one shared vocabulary for the whole kit.
   Keep springs/easings here so every section feels like one hand made it.
   ========================================================================== */

export const ease = {
  outExpo: [0.16, 1, 0.3, 1] as const,
  outQuint: [0.22, 1, 0.36, 1] as const,
  inOutSoft: [0.65, 0, 0.35, 1] as const,
};

export const spring = {
  reveal: { type: "spring", stiffness: 100, damping: 20 } as Transition,
  soft: { type: "spring", stiffness: 80, damping: 20 } as Transition,
  snappy: { type: "spring", stiffness: 200, damping: 25 } as Transition,
  menu: { type: "spring", stiffness: 300, damping: 30 } as Transition,
  dramatic: { type: "spring", stiffness: 60, damping: 18 } as Transition,
};

/** Stagger container — wrap items that should reveal in sequence. */
export const staggerContainer = (stagger = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});

/** Fade + rise, spring-weighted. The default reveal. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: spring.reveal },
};

export const fadeUpSoft: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: spring.soft },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: ease.outQuint } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: spring.reveal },
};

/** Default viewport config — reveal once, slightly before fully visible. */
export const viewportOnce = { once: true, margin: "-80px" } as const;
