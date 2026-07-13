# Engineering Handoff & Figma Architecture

> How to run, extend, reskin, and export this kit to Figma. Pairs with [`component-manifest.md`](./component-manifest.md) and [`design-tokens.md`](./design-tokens.md).

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # CI gate: typecheck + lint + static export
npm start
```
Stack: Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind v4 · Framer Motion 12 · Lenis 1 · lucide-react.

## Architecture rules (keep these true)
- **Content is data.** All copy in `src/lib/site.ts`. No strings hardcoded in components.
- **Color/space/motion are tokens.** Defined in `globals.css` (`:root`), surfaced to Tailwind via `@theme inline`, and to motion via `src/lib/motion.ts`. Components never hardcode hex/px that should be a token.
- **One engine, two renderers.** `useScrollScene` drives both the procedural hero (`proceduralScene.ts`) and the image sequence (`FrameSequenceCanvas`).
- **Client boundaries.** Anything using hooks/Framer/`window` is `"use client"`. Layout/page/Footer/Logo stay server components.
- **Performance contract.** DPR-capped canvas, RAF gated by IntersectionObserver, direct-DOM scroll updates, state only on visible-set change, reduced-motion fallbacks.

## Swap the hero to real rendered frames
1. Export 90–120 frames (`frame_0001.jpg…`) to `public/frames/`.
2. In `Hero.tsx`, replace the procedural canvas with:
   ```tsx
   const frames = Array.from({ length: 120 }, (_, i) =>
     `/frames/frame_${String(i + 1).padStart(4, "0")}.jpg`);
   return <FrameSequenceCanvas frames={frames}>{/* annotations */}</FrameSequenceCanvas>;
   ```
3. Keep annotation cards; pass them as children positioned over the canvas.

## Reskin checklist
- [ ] Brand ramp + surfaces in `globals.css` (`--brand-*`, `--glow-*`, `--ink-*`)
- [ ] Re-verify contrast (body/muted/dim ≥ AA; CTA white-on-gradient ≥4.5:1)
- [ ] Fonts in `layout.tsx` (`next/font`)
- [ ] All copy in `site.ts`
- [ ] (Optional) scene colors/morph in `proceduralScene.ts`
- [ ] `npm run build` green · re-run `qa-checklist.md` + `accessibility-audit.md`

---

## Figma Design System architecture (export target)
Build with **Atomic Design** and **Figma Variables** mapped 1:1 to the code tokens. Order matters — variables → styles → components → screens.

### 1. Variables (collections)
- **Primitives:** `ink/50…950`, `brand/400…700`, `glow/400…500` (raw colors); `radius/sm…pill`; `space/*`.
- **Semantic (alias):** `background`, `surface`, `surface-2`, `foreground`, `muted`, `dim`, `accent`, `accent-strong`, `glow`, `border`. Alias to primitives so a primitive change re-themes everything (mirrors CSS).
- **Modes:** one dark mode now; structure supports a future light mode by re-aliasing semantics.

### 2. Styles
- **Type:** Display/H1·H2·H3, Body/lg·base·sm, Eyebrow (mono), Mono — match the code scale (`leading`, `tracking`).
- **Effects:** `shadow/sm·md·lg`, `shadow/glow`, `inset-top` — match the token shadow stacks.
- **Grid:** 12-col, 1280 max, 24/32 gutters.

### 3. Components (atomic)
- **Atoms:** Button (variant: Primary/Secondary/Ghost; size: sm/md/lg; `showArrow`), Badge (`dot`), Logo, Icon slot.
- **Molecules:** SectionHeading, GlassCard/TiltCard surface, PricingCard (state: default/featured), FAQItem (state: collapsed/expanded), StatCell, TestimonialCard, NavLink, Marquee item.
- **Organisms:** Navbar (state: top/scrolled, + mobile menu), Hero (with annotation cards), Bento grid, Showcase row, Process, Stats band, Testimonials, Pricing, FAQ, FinalCTA, Footer.
- Use **Auto Layout everywhere**, responsive resizing, and component **properties** that mirror the React props (so Code Connect snippets match).

### 4. States to include (every interactive component)
Default · Hover · Focus · Active/Pressed · Disabled · Loading · Empty · Error · Success — per `copy-deck.md` state table.

### 5. Screens
Assemble Home from **instances of the main components** (never detached), at desktop (1440) and mobile (390). Every element on the screen links back to its main component so design-to-code parity holds.

### 6. Code Connect
Map each Figma main component to its code path with prop names mirrored exactly (see `component-manifest.md`). This makes the snippet Figma shows the snippet engineers paste.

### Invoking the export
Use the Figma MCP: load the `figma-generate-library` skill to build variables/styles/components, then `figma-generate-design` to assemble the screens from linked instances, then map with `figma-code-connect`. Run `search_design_system` first to reuse anything that already exists.
