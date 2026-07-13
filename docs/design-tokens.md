# Design Tokens

All tokens live in [`src/app/globals.css`](../src/app/globals.css) under `:root`, then bridge into Tailwind v4 utilities via `@theme inline`. Architecture: **primitives → semantic → component**. Edit primitives/semantics to reskin; components read semantics only.

## Why this structure
- **Primitives** (`--ink-*`, `--brand-*`, `--glow-*`) are raw values. Never reference them directly in components.
- **Semantic** tokens (`--background`, `--foreground`, `--accent`, `--border` …) map primitives to meaning. Components use these.
- **Component** tokens (`--shadow-*`, `--radius-*`, `--gradient-*`, easings) are reusable recipes.

Change a brand color in one primitive and it cascades everywhere through the semantic layer.

## Color
| Semantic | Default | Tailwind utility |
|---|---|---|
| `--background` | `#08080C` | `bg-background` |
| `--surface` | `#101018` | `bg-surface` |
| `--surface-2` | `#16161F` | `bg-surface-2` |
| `--foreground` | `#F4F4F6` | `text-foreground` |
| `--muted` | `#9A9AA6` | `text-muted` |
| `--dim` | `#6B6B78` | `text-dim` |
| `--accent` | `#2F80FF` | `text-accent` / `bg-accent` |
| `--glow` | `#22D3EE` | `text-glow` |
| `--border` | `rgba(255,255,255,.08)` | `border-border` |

## Elevation (shadows)
`--shadow-sm` · `--shadow-md` · `--shadow-lg` — layered, dark-tuned depth.
`--shadow-glow` — accent ring + bloom for primary CTAs / featured cards.
`--shadow-inset-top` — 1px top highlight that sells the "lit from above" look.

## Radii
`--radius-sm 10` · `--radius 16` · `--radius-lg 22` · `--radius-xl 28` · `--radius-pill 9999`.

## Gradients
`--gradient-brand` (blue→azure) · `--gradient-glow` (blue→cyan) · `--gradient-text` (white→grey for display headings).

## Motion tokens
Easings: `--ease-out-expo`, `--ease-out-quint`, `--ease-in-out-soft`.
Durations: `--dur-fast 200ms`, `--dur 400ms`, `--dur-slow 700ms`.
Spring vocabulary lives in [`src/lib/motion.ts`](../src/lib/motion.ts): `reveal 100/20`, `soft 80/20`, `snappy 200/25`, `menu 300/30`, `dramatic 60/18`.

## Utility classes (in globals.css)
`.glass` / `.glass-strong` · `.card` · `.text-gradient` / `.text-gradient-brand` · `.aurora` · `.hairline` · `.bg-grain` · `.animate-marquee` · `.animate-spin-slow` · `.shimmer` · `.sticky-screen` · `.scroll-stage` · `.container-page`.

## Reskin recipe
```css
/* 1. Brand ramp */
--brand-400: …; --brand-500: …; --brand-700: …; --glow-400: …;
/* 2. (optional) shift the neutral temperature */
--ink-950: …; /* canvas */  --ink-050: …; /* text */
/* 3. (optional) radius personality: sharp = lower, soft = higher */
--radius: 12px;
```
Rebuild not required in dev — Tailwind v4 + CSS vars update live.
