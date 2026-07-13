# Art Direction — Premium 3D / Immersive Scroll

> The single visual language for this kit. Lock it once; hold it across copy, assets, Figma, and code. This is the worked example for the **Aether** demo — duplicate and edit it per brief.

## One-line direction
Cinematic, near-black depth canvas where a single electric-blue→cyan light source does all the talking — restraint everywhere except one signature 3D moment.

## Mood
Confident, quiet, engineered. Think a darkened studio with one beam of light on a rotating object. Premium SaaS meets motion studio. Never loud, never cluttered, never "AI-generated collage."

## Palette
| Role | Token | Value | Notes |
|---|---|---|---|
| Canvas | `--background` | `#08080C` | Near-black, never pure `#000` |
| Surface | `--surface` / `--surface-2` | `#101018` / `#16161F` | Layered, subtle |
| Text | `--foreground` | `#F4F4F6` | Warm white, never pure `#FFF` |
| Muted | `--muted` | `#9A9AA6` | Body / secondary |
| Accent | `--brand-500` | `#2F80FF` | Electric blue — the signature |
| Anchor | `--brand-700` | `#1D4ED8` | Deep azure, gradient endpoint |
| Glow | `--glow-400` | `#22D3EE` | Cyan — highlights, depth cue |

**Rule:** one accent family only. Blue→azure for brand, cyan as the depth/glow cue. No competing accents, no rainbow gradients, no "AI purple" haze over everything.

## Material & light
- **Glass** over **neumorphism**: floating translucent panels (`backdrop-blur`, hairline borders) above the dark canvas.
- One implied light source, top-center. Highlights on top edges (`--shadow-inset-top`), shadows pooling below.
- Depth via layered shadows + radial aurora glow, not heavy drop shadows.
- Subtle film grain (`.bg-grain`) at ~40% overlay to kill banding and add texture.

## Typography
- **Geist Sans** display + body, **Geist Mono** for eyebrows/labels/metrics.
- Display: `font-semibold`, `tracking-tight`, `leading-[1.0–1.05]`, max `15–20ch`.
- Body: `leading-relaxed`, max `48–55ch`, `--muted`.
- Eyebrows: mono, uppercase, `tracking-[0.2–0.3em]`, tiny.

## The signature moment
A pinned canvas with a **glowing particle object that morphs sphere → torus-knot and rotates as you scroll**, with additive bloom and two faint orbital rings. Exactly one per page. Everything else stays calm so this reads as the hero.

## Motion
- Reveal: spring `stiffness 100 / damping 20`, fade + 28px rise, stagger 0.07–0.1, fire once.
- Hero entrance softer (`80/20`); FAQ snappy (`200/25`); menu fast (`300/30`).
- Parallax: layered panels drift at different rates with scroll.
- Micro-interactions emerge from the element touched (magnetic buttons, tilt+spotlight cards).
- Always interruptible; always honors `prefers-reduced-motion`.

## Do / Don't
**Do:** deep negative space · one signature object · tight display type · token-mapped color · glass depth · purposeful motion.
**Don't:** floating stock 3D spheres · lens flares · five gradients on one screen · pure black/white · two CTAs competing in the hero · autoplay carousels · motion on every element · drop-shadow soup.
