# Layout Research (Mobbin-backed)

> Evidence-backed, per-section layout decisions from real shipping products. Every reference links to its canonical Mobbin screen. Pulled via the Mobbin MCP (`search_screens`, platform `web`).

## Reference set — premium dark 3D heroes
| Product | Why it's relevant | Screen |
|---|---|---|
| Resend | Near-black canvas, isometric 3D cube as the single hero subject, single raking light, editorial display type, left copy / right object | [mobbin](https://mobbin.com/screens/72bd36ac-0d76-4f93-b5a2-1a73afb92d92) |
| Fey | Ultra-minimal black, one floating 3D object centered, glow pooling beneath — restraint as luxury | [mobbin](https://mobbin.com/screens/2e3533e4-07db-412c-a52e-8d71f3f32915) |
| Modal | Dark stage with a single accent-glow 3D platform; logo trust row pinned under hero | [mobbin](https://mobbin.com/screens/1f74f012-bf20-4dcd-8fc6-7eec1522d852) |
| Pitch | Dark CTA with a vivid 3D glyph + cube props; violet primary button | [mobbin](https://mobbin.com/screens/8a5eb009-41a7-4073-baee-6c3890efe44d) |
| Contra | Editorial "Independence starts here" headline, 3D subject beside copy | [mobbin](https://mobbin.com/screens/f2e37765-4ef9-4c36-bad6-9c4555999afc) |
| Spline | Isometric 3D scene as the product's own proof | [mobbin](https://mobbin.com/screens/d23ef6e1-475b-424b-abfa-76297f584c45) |

**Takeaways applied to our Hero:** exactly one 3D subject; near-black (not pure black); one light source + glow pooling; editorial tight display type; a single primary CTA + quiet secondary; trust/logo row immediately after. Our differentiator: the subject is **scroll-scrubbed and morphs**, not static.

## Reference set — pricing (3-tier, featured middle)
| Product | Pattern confirmed | Screen |
|---|---|---|
| Miro | 3 columns, **middle plan elevated + colored** as the hero choice | [mobbin](https://mobbin.com/screens/8539b638-4579-4ecc-8f61-329ada251f5f) |
| Asana | "Recommended" badge, per-tier "Everything in X, plus" lists | [mobbin](https://mobbin.com/screens/bfbd3942-33a8-4924-a22d-bd44a71a8a6f) |
| Airwallex | "Best Value" ribbon on the middle tier | [mobbin](https://mobbin.com/screens/03a25b36-417f-4e01-ab26-36ea3caa709d) |
| Jasper | Middle "Pro" outlined in brand color, check-list features | [mobbin](https://mobbin.com/screens/3c0ccb9e-c24e-4d9f-9adb-7d0ca0de7928) |
| Dub | "Recommended" pill on the middle plan, monthly/yearly toggle | [mobbin](https://mobbin.com/screens/61a776ad-d2ec-4bb7-a54f-f3bd1906d1f7) |

**Takeaways applied to our Pricing:** 3 tiers; **middle featured** with a "Most popular" badge, accent ring, and slight elevation; check-listed features; clear price + cadence; single CTA per card. (Monthly/annual toggle is a documented phase-2 enhancement.)

## Per-section decisions
| Section | Decision | Grounded in |
|---|---|---|
| Hero | Pinned 3D subject + centered editorial headline + 1 primary CTA; copy fades on scroll as the scene takes over | Resend, Fey, Contra |
| Social proof | Edge-faded logo marquee immediately below hero | Modal |
| Features | Asymmetric **bento** (1 hero 2×2 cell + supporting) over a uniform grid for visual interest | common in modern dark SaaS |
| Showcase | Alternating copy/visual rows with layered **parallax** panels | immersive-scroll category |
| Process | 3 numbered steps with a connecting hairline | Asana-style clarity |
| Stats | 4-up band, count-up on view | credibility pattern |
| Testimonials | 3 quote cards, initials avatars | standard, low-risk |
| Pricing | 3 tiers, middle featured + badge | Miro, Airwallex, Dub, Jasper |
| FAQ | Single-open accordion, sticky heading beside it | objection-handling standard |
| Final CTA | Centered, aurora glow, one primary + one quiet secondary | Pitch |

## Method notes
- Kept `limit` low (5–6) per query to manage context.
- Searched `web` platform, `deep` mode for intent.
- For a real brief, re-run with the product's vertical (e.g. "fintech onboarding flow") and cite the returned `mobbin_url`s here before building.
