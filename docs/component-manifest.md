# Component Manifest

> Every component, its source, the tokens it reads, and its intended Figma Code Connect mapping. No component hardcodes a hex or px that should be a token.

## Primitives (`src/components/ui/`)
| Component | Source | Tokens used | Figma main component | Code Connect |
|---|---|---|---|---|
| `Button` | authored | `--gradient-brand`, `--shadow-glow`, `--accent-contrast`, `--radius-pill`, ease vars | `Button/Primary·Secondary·Ghost` | `variant`, `size`, `showArrow` → props |
| `Badge` | authored | `--glass-bg`, `--glass-border`, `--accent`, `--muted` | `Badge/Eyebrow` | `dot` boolean |
| `SectionHeading` | authored | `--foreground`, `--muted`, type scale | `Pattern/SectionHeading` | `eyebrow`, `title`, `subtitle`, `align` |
| `GlassCard` | authored | `.card` / `.glass`, `--shadow-md`, `--radius-lg` | `Surface/Card·Glass` | `tone`, `glow` |
| `TiltCard` | authored | `.card`, spotlight `--accent` | `Surface/Card` (interactive) | static fallback in Figma |
| `Marquee` | authored | mask gradient, `--marquee-duration` | `Pattern/LogoMarquee` | `duration`, `fade` |
| `MagneticButton` | authored | — (wrapper) | n/a (interaction) | document as behavior |
| `ScrollProgress` | authored | `--gradient-glow` | `Pattern/ScrollProgress` | n/a |
| `Preloader` | authored | `--gradient-glow`, `.aurora`, `--border-strong` | `State/Loading` | `progress`, `label` |
| `Logo` | authored | brand gradient stops | `Brand/Logo` | `className` |
| `FrameSequenceCanvas` | authored | `.scroll-stage`, `.sticky-screen` | `Pattern/HeroCanvas` (image placeholder) | document props |

## Sections (`src/components/sections/`)
| Section | Composes | Tokens / classes |
|---|---|---|
| `Navbar` | Logo, Button | `.glass-strong`, `--shadow-md`, `--radius-pill` |
| `Hero` | Badge, Button, MagneticButton, canvas | `.scroll-stage`, `.aurora`, `.bg-grain`, gradient text |
| `LogoMarquee` | Marquee | `--border`, `--dim` |
| `BentoFeatures` | SectionHeading, TiltCard, Reveal | bento spans, `.glass`, `--glow` |
| `ParallaxShowcase` | SectionHeading, motion parallax | `.glass`, `--gradient-glow` |
| `ProcessSteps` | SectionHeading, Reveal | `.card`, `.hairline`, `--glow` |
| `Stats` | CountUp, Reveal | `.card`, `--glow` |
| `Testimonials` | SectionHeading, Reveal | `.card`, `--gradient-brand` |
| `Pricing` | SectionHeading, Button | `.card`, `.accent-ring`, `--gradient-brand` |
| `FAQ` | SectionHeading, AnimatePresence | `--border`, `.glass`, spring `snappy` |
| `FinalCTA` | Badge, Button, MagneticButton | `.aurora`, `.bg-grain`, `--gradient-glow` |
| `Footer` | Logo | `.hairline`, `.glass`, `--dim` |

## Sourcing policy (registries)
When sourcing instead of authoring, stay inside one visual language and remap every imported color/space/radius to the tokens above:
- Base primitives → **shadcn/ui**
- Flashy effects (marquee, spotlight, 3D cards) → **Magic UI / Aceternity / Cult UI**
- Blocks/sections → **Origin UI / Tailark / HyperUI**
- Discovery → **registry.directory**, **awesome-shadcn-ui**
- Bespoke marketing UI / micro-interactions → **Magic 21st MCP** (`inspiration → builder → refiner`), then integrate the snippet and token-map it.

## Code Connect workflow (Figma)
1. Build the Figma library (variables → styles → components) — see [`handoff.md`](./handoff.md).
2. For each row above, map the Figma main component to its code path with Code Connect so design-to-code stays in sync.
3. Mirror prop names exactly (`variant`, `size`, `tone`, `showArrow`) so the snippet Figma shows is the snippet engineers paste.
