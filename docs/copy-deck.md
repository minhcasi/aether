# Copy Deck — Aether (demo)

> Every word on the page, in one place, so writing and layout stay in sync. The source of truth in code is [`src/lib/site.ts`](../src/lib/site.ts). Voice: human, specific, confident. No jargon ("leverage/synergy/unlock/seamless/robust"), no hype, no AI throat-clearing.

## Voice & tone
- **Plain over clever.** Say the real thing. "Smooth on a three-year-old phone" beats "blazingly performant."
- **Specific over vague.** Numbers, nouns, outcomes. "120 frames, zero jank" not "amazing performance."
- **Short sentences.** One idea each. Read it aloud; if you stumble, cut it.
- **Active voice, second person.** "Drop in a scene." not "A scene can be added."

## Hero
- Eyebrow: **Spatial design, shipped**
- H1: **Build worlds that move when people scroll**
- Sub: *Aether renders cinematic 3D on the web without the WebGL headache. Drop in a scene, scrub it with scroll, and ship something people actually remember.*
- CTAs: **Start building** · *Watch the reel*
- Scene annotations: *120 frames, zero jank* · *Smooth on a three-year-old phone* · *Swap the scene, keep the magic*

## Social proof
- Label: **Trusted by teams shipping at**

## Features (bento)
- Eyebrow: **Why Aether** — H2: **Everything the moment needs, nothing it doesn't**
- Scene, meet scroll · Built for 60fps · Tokens all the way down · Motion with intent · Drop-in sections · Accessible by default *(full bodies in `site.ts`)*

## Showcase
- Eyebrow: **In the wild** — H2: **Depth that pulls people through the page**
- Halo Audio · Form & Co · Northwind EV (each with a real outcome metric)

## Process
- Eyebrow: **How it works** — H2: **From flat brief to living page in three moves**
- 01 Bring a scene · 02 Wire the scroll · 03 Skin and ship

## Pricing
- H2: **Start free. Pay when it ships.** — Studio / Team (featured) / Scale

## FAQ
- H2: **The things people ask before they commit** — 5 objection-handling Q&As

## Final CTA
- **Give people a reason to keep scrolling** · *Start building* / *Talk to us*

---

## State copy (empty / error / loading / success)
Not all states render in the demo, but the kit ships the copy so they're never an afterthought.

| State | Where | Copy |
|---|---|---|
| Loading | Hero / frame engine | **Compositing scene** + live % |
| Reduced-motion | Global | *(silent — animations resolve to final state; no banner)* |
| Empty — search/showcase | Showcase filter (phase 2) | **Nothing here yet.** Try a different filter, or [see all work]. |
| Error — form submit | Trial signup (phase 2) | **That didn't go through.** Check your email address and try again — nothing was lost. |
| Error — network/video | Header video | *(poster frame stays; no error shown to the user)* |
| Success — signup | Trial signup (phase 2) | **You're in.** Check your inbox for the magic link — it lands in under a minute. |
| Disabled CTA | Forms | Tooltip: **Add your work email to continue.** |
| 404 | `/not-found` | **This page drifted off.** [Back to home] — the good stuff is still there. |

## Microcopy rules
- Buttons are verbs: *Start building*, *Book a call*, *View case study*.
- Never "Submit." Name the outcome: *Start free trial*.
- Errors say what happened + how to recover + reassure (no blame, no codes).
- Empty states offer the next action, not an apology.
