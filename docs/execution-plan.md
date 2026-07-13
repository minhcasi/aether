# Execution Plan

> Phased, checkpointed build. Mirrors the master pipeline; each phase consumes the previous artifact by name. Status reflects the demo build.

| # | Phase | Output | Gate | Status |
|---|---|---|---|---|
| 0 | Intake & art direction | `art-direction.md` | One locked visual language | ✅ |
| 1 | Research & PRD | `PRD.md`, `sitemap.md` | Approved scope + IA | ✅ |
| 2 | Layout research | `layout-research.md` | Per-section decisions cited | ✅ |
| 3 | Content & copy | `copy-deck.md`, `site.ts` | Humanized copy per section | ✅ |
| 4 | Assets & motion | `asset-manifest.md` | Prompt packs + motion plan | ✅ |
| 5 | Design system + tokens | `globals.css`, `design-tokens.md` | Tokens → utilities wired | ✅ |
| 6 | Components & engine | `src/components/*`, `useScrollScene` | Sections from primitives | ✅ |
| 7 | Build | running Next.js app | `npm run build` green | ✅ |
| 8 | QA & handoff | `qa-checklist.md`, `accessibility-audit.md`, `handoff.md` | Audits pass | ✅ |
| 9 | Figma export | design system + linked screens | Code Connect mapped | ⏳ on request |

## Build order (followed)
1. Scaffold (Next 16 + TS + Tailwind v4) → deps (framer-motion, lenis, lucide).
2. Tokens in `globals.css` (primitive→semantic→component).
3. Foundation: `utils`, `motion`, `SmoothScrollProvider`, `site.ts`, layout.
4. Primitives: Reveal, Button, Badge, SectionHeading, GlassCard, TiltCard, Marquee, MagneticButton, ScrollProgress, Preloader.
5. **Engine first:** `useScrollScene` + `proceduralScene` + `FrameSequenceCanvas`.
6. **Hero** (signature) before other sections.
7. Sections top→bottom: Navbar, LogoMarquee, Bento, Showcase, Process, Stats, Testimonials, Pricing, FAQ, FinalCTA, Footer.
8. Compose `page.tsx`; verify `build` + dev render.
9. Pipeline docs; QA; accessibility; handoff.

## Checkpoints
After each phase: summarize output, name open decisions, verify the gate before spending the next phase's effort. Propagate upstream changes downstream (e.g., a token change re-flows every section).

## Definition of done
Tokens + sections + running app share one visual language and one token set; build is green; AA audit has zero criticals; docs + handoff complete; Figma export ready to invoke.
