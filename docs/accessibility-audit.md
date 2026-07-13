# Accessibility Audit — WCAG 2.2 AA

> Status as of the demo build. ✅ pass · ⚠️ verify in context · ➖ N/A this release. Reduced-motion, focus, and contrast were treated as build requirements, not bolt-ons.

## Perceivable
| Criterion | Status | Notes |
|---|---|---|
| 1.1.1 Non-text content | ✅ | Decorative canvas/aurora/grain marked `aria-hidden`; icons are decorative beside text labels; Logo has accessible name via nav link |
| 1.3.1 Info & relationships | ✅ | Semantic `header`/`main`/`section`/`nav`/`footer`/`figure`; headings nest h1→h2→h3→h4 |
| 1.4.3 Contrast (minimum) | ✅ | Body `#F4F4F6` ~18:1; muted `#9A9AA6` ~7.2:1; **dim tuned to ~5:1**; glow text ~10.9:1; **primary CTA white-on-gradient ~6.7:1** after deepening the gradient start |
| 1.4.11 Non-text contrast | ✅ | Borders/focus ring/controls ≥3:1; glass borders supported by layout, not sole signal |
| 1.4.10 Reflow | ✅ | Responsive 1→2→4 col; no horizontal scroll at 320px; `overflow-x: hidden` on body |
| 1.4.12 Text spacing | ✅ | Relative units, `leading-relaxed`; no fixed-height text clipping |
| 1.4.13 Content on hover/focus | ✅ | Tilt spotlight + magnetic are decorative; no essential content trapped in hover |

## Operable
| Criterion | Status | Notes |
|---|---|---|
| 2.1.1 Keyboard | ✅ | Nav, mobile menu, pricing, FAQ accordion all keyboard-operable (native `button`/`a`) |
| 2.1.2 No keyboard trap | ✅ | Menu/accordion don't trap focus |
| 2.2.2 Pause/stop/hide | ✅ | Marquee + idle scene are decorative; reduced-motion stops them; no autoplay carousel |
| 2.3.1 Three flashes | ✅ | No flashing; bloom pulses are slow and low-contrast |
| 2.4.1 Bypass blocks | ⚠️ | Landmarks present; **add a visible "skip to content" link** if used as a multi-page app |
| 2.4.3 Focus order | ✅ | DOM order matches visual order |
| 2.4.7 Focus visible | ✅ | Global `:focus-visible` outline (2px accent, 2px offset), never removed |
| 2.4.11 Focus not obscured (2.2) | ✅ | Sticky nav is compact; anchored targets not hidden behind it in tested sections |
| 2.5.8 Target size (2.2) | ✅ | Nav/menu/CTA targets ≥24px; primary controls ≥44px |

## Understandable
| Criterion | Status | Notes |
|---|---|---|
| 3.1.1 Language of page | ✅ | `<html lang="en">` |
| 3.2.3 Consistent navigation | ✅ | Nav consistent; anchors stable |
| 3.3.1 Error identification | ✅ (copy) | Error/empty/success copy authored in `copy-deck.md` for form-bearing reskins |
| 3.3.2 Labels/instructions | ✅ | Buttons labelled by content; `aria-label` on icon-only menu toggle; `aria-expanded` on toggles |

## Robust
| Criterion | Status | Notes |
|---|---|---|
| 4.1.2 Name/role/value | ✅ | Native elements; `aria-expanded` on nav menu + FAQ; links/buttons used semantically |
| 4.1.3 Status messages | ⚠️ | Preloader/count-ups are visual; add `aria-live="polite"` if surfacing async status in a reskin |

## Reduced motion (1.4.x / 2.3 cluster)
- Global `@media (prefers-reduced-motion: reduce)` collapses animations/transitions to ~instant.
- `SmoothScrollProvider` disables Lenis when reduced motion is set.
- `useScrollScene` switches to scroll-only redraw (no idle animation).
- `TiltCard`, `MagneticButton`, `CountUp` all short-circuit to static/final states.

## Recommended before production
1. Add a visible **skip-to-content** link (2.4.1) if the kit becomes multi-page.
2. Add `aria-live="polite"` to async status regions in form-bearing reskins (4.1.3).
3. Re-run **axe DevTools** + manual screen-reader pass (VoiceOver/NVDA) after each reskin.
4. Verify focus-not-obscured on any new sticky/overlay you add.
