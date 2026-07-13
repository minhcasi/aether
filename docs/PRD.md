# PRD — Aether (demo) · reusable template

> Worked example for the demo brand **Aether**. Replace the bracketed intent with your own brief; the structure stays.

## 1. Summary
**Aether** is a tool that lets product teams ship cinematic, scroll-driven 3D web experiences without writing WebGL. This PRD covers the **marketing site** whose job is to convert visitors into free-trial signups.

## 2. Problem
Teams want the "Igloo / Apple-AirPods" scroll effect but hit three walls: WebGL is heavy and brittle, it janks on mobile, and rebranding a bespoke build is expensive. They settle for flat pages that don't get remembered.

## 3. Goals & success metrics
| Goal | Metric | Target |
|---|---|---|
| Drive trial signups | Hero → signup CVR | ≥ 4.5% |
| Prove the product in-page | Scroll depth to Pricing | ≥ 55% |
| Hold attention | Median time on page | ≥ 75s |
| Stay fast | Lighthouse perf (desktop / mobile) | ≥ 95 / 80 |
| Be inclusive | WCAG 2.2 AA | 0 criticals |

**Non-goals:** app/dashboard UI, blog system, pricing checkout flow, localization (phase 2).

## 4. Audience & personas
- **Maya — Design Lead (primary).** Wants a "wow" launch page without a 6-week 3D build. Cares about polish, motion quality, reskin speed. Skeptical of performance.
- **Devin — Front-end Engineer (champion/blocker).** Will implement it. Cares about typed code, tokens, no jank, accessibility, handoff parity.
- **Priya — Founder (economic buyer).** Cares about differentiation, speed-to-launch, and that it works on her phone in the demo.

## 5. Jobs-to-be-done
- When launching a product, **help me** make a page people screenshot, **so I can** earn attention without an agency budget.
- When rebranding, **help me** re-theme the whole site fast, **so I can** ship in a day, not a quarter.
- When my traffic is mostly mobile, **help me** keep the 3D smooth, **so I** don't trade delight for bounce.

## 6. Scope (this release)
Single-page marketing site: Hero (signature 3D) · social proof · features (bento) · showcase (parallax) · process · stats · testimonials · pricing · FAQ · final CTA · footer. Plus reduced-motion + responsive + AA.

## 7. Requirements
**Functional:** scroll-scrubbed hero scene; sticky glass nav with scroll state + mobile menu; reveal-on-scroll across sections; interactive pricing + FAQ; working in/out states for menu and accordion.
**Non-functional:** ≤ 2.5MB median hero payload; 60fps scroll on a 3-yr-old phone; no CLS from the canvas; keyboard-operable; reduced-motion parity.

## 8. Risks & mitigations
| Risk | Mitigation |
|---|---|
| 3D janks on mobile | Frame-sequence (not runtime WebGL) + DPR cap + RAF/IO gating |
| Looks "AI-generic" | Locked single art direction + token discipline + one signature object |
| Motion excludes users | `prefers-reduced-motion` fallbacks everywhere |
| Rebrand cost | Token + `site.ts` content separation |

## 9. Open questions
- Final brand typeface? (default Geist)
- Real rendered hero frames vs. procedural scene at launch?
- Pricing tiers final?
