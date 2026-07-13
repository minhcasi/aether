# Sitemap & Information Architecture

> Single-page marketing site with anchor navigation. Section order is a conversion narrative: hook → trust → value → proof → action.

## Page map
```
/ (Home)
├── #top        Hero — signature 3D scene + primary CTA
├── (trust)     Logo marquee — social proof band
├── #features   Bento — what it does (6 capabilities)
├── #showcase   Parallax showcase — proof in the wild (3 cases)
├── #process    Process — how it works (3 steps)
├── (stats)     Stats band — credibility numbers (4)
├── (voices)    Testimonials — social proof (3)
├── #pricing    Pricing — 3 tiers, middle featured
├── #faq        FAQ — objection handling (5)
├── #cta        Final CTA — convert
└── (footer)    Footer — nav, social, legal
```

## Narrative logic
| Stage | Section | Visitor question answered |
|---|---|---|
| Hook | Hero | "What is this and why care?" |
| Trust | Logo marquee | "Who else uses it?" |
| Value | Bento features | "What do I actually get?" |
| Proof | Showcase | "Does it work for real?" |
| Clarity | Process | "How hard is it?" |
| Credibility | Stats | "Can I believe the claims?" |
| Reassurance | Testimonials | "Do people like it?" |
| Decision | Pricing | "What's it cost?" |
| Objections | FAQ | "But what about…?" |
| Action | Final CTA | "OK, how do I start?" |

## Navigation model
- **Primary:** sticky glass top-nav (Product/Showcase/Process/Pricing/FAQ) + one CTA. Anchors with smooth scroll (Lenis).
- **Mobile:** hamburger → full-width glass sheet, body-scroll-locked, closes on selection.
- **Reading aid:** top `ScrollProgress` bar.

## Future pages (phase 2, out of scope)
`/showcase/[case]`, `/docs`, `/changelog`, `/pricing` (full), `/legal/*`. The token + section system extends to all of them without new primitives.
