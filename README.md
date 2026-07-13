# Premium 3D Kit

A brand-agnostic, production-ready starter for **premium 3D / immersive-scroll websites** — the Igloo / Active Theory / Lusion aesthetic, built on Next.js + TypeScript + Tailwind v4 + Framer Motion + Lenis.

It ships with a complete, working demo (the **Aether** landing page) and a token system designed so you can **reskin the entire site to any brand by editing a handful of files**. It is also the code half of an end-to-end design pipeline — see [`docs/`](./docs) for the research, copy, asset, component, QA, and handoff artifacts.

> **The signature move:** a pinned `<canvas>` that scrubs a 3D scene as you scroll. The demo renders that scene **procedurally** (a glowing particle object that morphs sphere → torus-knot) so it works with **zero external assets**. When you have real rendered frames, drop them into the production [`FrameSequenceCanvas`](./src/components/ui/FrameSequenceCanvas.tsx) and it scrubs them the same way.

---

## Quickstart

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (typechecks + lints)
npm start        # serve the production build
```

Requires Node 18.18+ (tested on Node 24).

---

## What's inside

```
src/
├── app/
│   ├── layout.tsx           # fonts, metadata, SmoothScrollProvider
│   ├── page.tsx             # composes the sections (no logic)
│   └── globals.css          # ← design tokens (the reskin surface)
├── components/
│   ├── providers/
│   │   └── SmoothScrollProvider.tsx   # Lenis, Safari-safe, reduced-motion aware
│   ├── ui/                  # reusable primitives (see below)
│   └── sections/            # Navbar … Footer (one file per section)
└── lib/
    ├── site.ts              # ← all copy & content (the reskin surface)
    ├── useScrollScene.ts    # the shared scroll-driver + drawImageCover
    ├── proceduralScene.ts   # the asset-free 3D particle scene
    ├── motion.ts            # shared springs / easings / variants
    └── utils.ts             # cn(), clamp, lerp, mapRange
```

### Primitives (`src/components/ui/`)
| Component | Purpose |
|---|---|
| `FrameSequenceCanvas` | **Production** scroll-scrubbed image-sequence engine, with real preloader |
| `Reveal` / `RevealItem` | Staggered scroll-reveal containers |
| `Button` | Primary / secondary / ghost; renders as link or button; optional arrow |
| `Badge` | Glass eyebrow pill with pulsing accent dot |
| `SectionHeading` | Eyebrow + title + subtitle with consistent rhythm |
| `GlassCard` / `TiltCard` | Surfaces; TiltCard adds pointer-reactive 3D tilt + spotlight |
| `Marquee` | Seamless infinite scroller (edge-faded) |
| `MagneticButton` | Subtle cursor-attraction wrapper |
| `ScrollProgress` | Top brand-gradient reading-progress bar |
| `Preloader` | Full-bleed progress overlay for the image engine |
| `Logo` | Isometric-cube mark + wordmark |

---

## Reskin in three files

This kit is built so that **content, brand, and motion are data — not hardcoded into components.**

1. **`src/app/globals.css`** — the design tokens. Change the brand ramp, surfaces, radii, and shadows here and the whole site re-themes. Start with:
   ```css
   --brand-500: #7c5cff;   /* your primary accent     */
   --brand-700: #4f46e5;   /* your secondary / anchor */
   --glow-400:  #22d3ee;   /* your glow / highlight   */
   --background: var(--ink-950);
   ```
2. **`src/lib/site.ts`** — every word on the page (nav, hero, features, pricing, FAQ, footer …). No copy lives inside components.
3. **`src/lib/proceduralScene.ts`** *(optional)* — swap the particle colors, point count, or the sphere↔knot morph for a different signature object. Or replace the Hero's procedural canvas with `FrameSequenceCanvas` and your own rendered frames.

Fonts live in [`src/app/layout.tsx`](./src/app/layout.tsx) (`next/font`). Swap `Geist` for your brand typeface there.

---

## Using the production frame-sequence engine

When you have a rendered loop (90–120 frames exported from Blender / C4D / After Effects as `frame_0001.jpg …`):

```tsx
// 1. Put frames in /public/frames/
// 2. Use the engine anywhere:
const frames = Array.from({ length: 120 }, (_, i) =>
  `/frames/frame_${String(i + 1).padStart(4, "0")}.jpg`,
);

<FrameSequenceCanvas frames={frames} loaderLabel="Loading scene">
  {/* optional annotation cards positioned over the canvas */}
</FrameSequenceCanvas>
```

The engine preloads every frame behind a real progress bar, sizes the canvas for device-pixel-ratio, scrubs to scroll, and zooms 1.3× on mobile so the subject reads on small screens.

### Performance contract (don't break these)
- DPR-aware canvas sizing (capped at 2× for fill-rate).
- One RAF loop, gated by an `IntersectionObserver` so it only runs on screen.
- Canvas/opacity/transform updates go **direct to the DOM via refs** — never React state on a scroll value.
- Annotation visibility updates state **only when the visible set changes**.
- Everything honors `prefers-reduced-motion`.

---

## The design pipeline (`docs/`)

This repo is the build output of a larger, repeatable process. Each artifact is a worked example for the Aether demo **and** a reusable template for your next brief:

| File | What it is |
|---|---|
| [`MASTER-PROMPT.md`](./docs/MASTER-PROMPT.md) | Paste-in agent prompt that runs the whole brief → design-system pipeline |
| [`art-direction.md`](./docs/art-direction.md) | The locked visual language (palette, material, motion, do/don't) |
| [`design-tokens.md`](./docs/design-tokens.md) | Token reference + how they map to Tailwind utilities |
| [`PRD.md`](./docs/PRD.md) | Product requirements: personas, JTBD, scope, metrics |
| [`sitemap.md`](./docs/sitemap.md) | Information architecture + per-page intent |
| [`execution-plan.md`](./docs/execution-plan.md) | Phased build plan with checkpoints |
| [`layout-research.md`](./docs/layout-research.md) | Mobbin-style, evidence-backed per-section layout decisions |
| [`copy-deck.md`](./docs/copy-deck.md) | Humanized copy for every section, incl. empty/error states |
| [`asset-manifest.md`](./docs/asset-manifest.md) | Asset list + ready-to-paste image/video/3D prompt packs |
| [`component-manifest.md`](./docs/component-manifest.md) | Every component mapped to tokens + Figma Code Connect |
| [`qa-checklist.md`](./docs/qa-checklist.md) | Design-vs-build, heuristics, performance QA |
| [`accessibility-audit.md`](./docs/accessibility-audit.md) | WCAG 2.2 AA audit with statuses |
| [`handoff.md`](./docs/handoff.md) | Engineering handoff + Figma architecture spec |

---

## Accessibility

WCAG 2.2 AA is a baseline, not a bolt-on: reduced-motion fallbacks throughout, visible on-brand focus rings, semantic landmarks, labeled controls, real contrast on text, and keyboard-operable nav/FAQ/menu. See [`docs/accessibility-audit.md`](./docs/accessibility-audit.md).

## License

Yours to use and reskin for client and personal work. Replace this section with your license of choice.
