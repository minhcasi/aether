# QA Checklist

> Run before calling any build done. ✅ = verified in the demo build. Re-run all for each reskin.

## Build & types
- [x] `npm run build` passes (TypeScript + lint clean, static export OK)
- [x] No console errors on load (`GET / 200`)
- [x] `turbopack.root` pinned (no multi-lockfile root drift)
- [x] All client components marked `"use client"`
- [x] No hardcoded hex/px in components that should be tokens

## Visual parity
- [x] One visual language across all sections (no aesthetic blending)
- [x] Single accent family (blue→azure + cyan glow); no stray colors
- [x] Near-black canvas, warm-white text (no pure #000/#fff)
- [x] Type scale consistent (display/body/eyebrow) across sections
- [x] Spacing rhythm consistent (`py-24 md:py-32`, container width)
- [x] One signature hero moment; everything else calm

## Motion
- [x] Reveals use shared springs; fire once; no replay on scroll-back
- [x] Hero scene scrubs smoothly with scroll
- [x] Micro-interactions emerge from the element (magnetic, tilt+spotlight)
- [x] No motion on every element; purposeful only
- [x] `prefers-reduced-motion`: animations resolve to final state, smooth-scroll off

## Performance (frame engine)
- [x] DPR-aware canvas sizing (capped 2×)
- [x] RAF loop gated by IntersectionObserver
- [x] Canvas/opacity updates direct-to-DOM (no React state on scroll value)
- [x] Annotation state updates only when visible set changes
- [x] Procedural scene reuses a scratch buffer (no per-frame allocation)
- [ ] (Image engine) all frames preload behind real progress bar — verify with real frames
- [ ] Lighthouse: target ≥95 desktop / ≥80 mobile — run on deploy

## Responsive
- [x] Mobile (~390px): hero readable, particles centered, nav → hamburger
- [x] Bento collapses cleanly 1→2→4 cols
- [x] Showcase parallax rows stack on mobile
- [x] Pricing stacks; featured plan still distinguished
- [x] Mobile menu locks body scroll, closes on selection
- [ ] Verify on real iOS Safari (smooth scroll + canvas zoom)

## Content
- [x] No lorem ipsum, no placeholder copy
- [x] Buttons are verbs naming the outcome
- [x] Empty/error/success copy authored (`copy-deck.md`)
- [x] Metadata (title/description/OG) set from `site.ts`

## Cross-section heuristics (Nielsen)
- [x] Visibility of system status (scroll progress, preloader, count-ups)
- [x] Match to real world (plain language, no jargon)
- [x] Recognition over recall (persistent nav + anchors)
- [x] Aesthetic & minimalist design (restraint, negative space)
- [x] Help users recognize/recover from errors (state copy)

## Sign-off
- [x] Design-vs-build parity reviewed
- [x] Accessibility audit attached (`accessibility-audit.md`)
- [x] Handoff written (`handoff.md`)
