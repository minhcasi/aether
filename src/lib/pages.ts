/* ============================================================================
   FOOTER PAGE CONTENT — one source of truth for every inner page.
   Voice matches the rest of the kit: human, specific, no jargon.
   ========================================================================== */

import type { LucideIcon } from "lucide-react";
import {
  Sparkles,
  Rocket,
  Heart,
  Users,
  Gauge,
  ShieldCheck,
  BookOpen,
  Boxes,
  MessagesSquare,
  LifeBuoy,
  Code2,
  AtSign,
  Video,
  Mail,
  Zap,
  Layers,
  Palette,
  PlayCircle,
} from "lucide-react";

/* ---------------------------------- About --------------------------------- */
export const about = {
  eyebrow: "About Aether",
  title: "We make depth feel effortless",
  lede: "Aether started with a stubborn belief: the web can feel three-dimensional without melting a phone or burning a quarter of engineering time. So we built the engine we wished we had.",
  story: [
    {
      heading: "The problem we kept hitting",
      body: "Every team wanted the Apple-keynote scroll moment. Every team hit the same wall — WebGL is heavy, it janks on mobile, and a rebrand means rebuilding from scratch. People shipped flat pages and called it pragmatism.",
    },
    {
      heading: "What we did about it",
      body: "We separated the magic from the maintenance. A pre-rendered frame engine gives you the cinematic 3D; a token system makes the whole thing reskinnable in an afternoon. The hard parts are solved once, for everyone.",
    },
  ],
  values: [
    { icon: Sparkles, title: "Taste is a feature", body: "Restraint, rhythm, and one signature moment beat a pile of effects every time." },
    { icon: Gauge, title: "Fast is non-negotiable", body: "If it drops frames on a three-year-old phone, it isn't done. Performance is the baseline, not the bonus." },
    { icon: Heart, title: "Accessible by default", body: "Reduced-motion, real contrast, and keyboard support ship in the box — never as an afterthought." },
    { icon: Users, title: "Built to hand off", body: "Typed code, design tokens, and Figma parity so design and engineering never drift apart." },
  ],
  stats: [
    { value: "2023", label: "Founded" },
    { value: "14", label: "People, 6 countries" },
    { value: "9k+", label: "Sites shipped on Aether" },
    { value: "98", label: "Median Lighthouse score" },
  ],
  team: [
    { name: "Mara Devlin", role: "Co-founder, CEO", initials: "MD" },
    { name: "Tobias Frank", role: "Co-founder, CTO", initials: "TF" },
    { name: "Priya Anand", role: "Head of Design", initials: "PA" },
    { name: "Léo Martin", role: "Principal Engineer", initials: "LM" },
    { name: "Sana Khan", role: "Motion Lead", initials: "SK" },
    { name: "Idris Bello", role: "Developer Advocate", initials: "IB" },
  ],
};

/* --------------------------------- Careers -------------------------------- */
export const careers = {
  eyebrow: "Careers",
  title: "Build the web's most cinematic engine",
  lede: "We're a small, senior team that ships fast and sweats the details. If you care about craft and performance in equal measure, you'll fit right in.",
  perks: [
    { icon: Rocket, title: "Real ownership", body: "Small team, big surface area. You'll own features end to end, not tickets." },
    { icon: Heart, title: "Health, fully covered", body: "Medical, dental, and vision for you and your dependents, wherever you are." },
    { icon: Sparkles, title: "Remote-first, async", body: "Work where you think best. We optimize for outcomes, not hours online." },
    { icon: BookOpen, title: "Learning budget", body: "$2k a year for courses, conferences, and the tools that sharpen your craft." },
  ],
  roles: [
    { title: "Senior Frontend Engineer", team: "Engineering", location: "Remote · EU/US", type: "Full-time" },
    { title: "Motion Designer", team: "Design", location: "Remote · Global", type: "Full-time" },
    { title: "Developer Advocate", team: "Community", location: "Remote · US", type: "Full-time" },
    { title: "Product Designer", team: "Design", location: "Remote · EU", type: "Full-time" },
    { title: "Technical Writer", team: "Docs", location: "Remote · Global", type: "Contract" },
  ],
};

/* ---------------------------------- Blog ---------------------------------- */
export const blog = {
  eyebrow: "Blog",
  title: "Notes on motion, performance, and craft",
  lede: "Deep dives, release notes, and the occasional strong opinion from the team building Aether.",
  featured: {
    tag: "Engineering",
    title: "How we scrub 120 frames at 60fps on a phone",
    excerpt: "A look under the hood of the frame engine — preloading, device-pixel-ratio math, and why we never put scroll values in React state.",
    author: "Tobias Frank",
    date: "May 28, 2026",
    read: "9 min",
  },
  posts: [
    { tag: "Design", title: "One signature moment beats ten effects", excerpt: "The case for restraint in scroll-driven design, and how to choose your hero beat.", author: "Priya Anand", date: "May 14, 2026", read: "6 min" },
    { tag: "Motion", title: "Springs, not durations", excerpt: "Why physics-based motion feels alive and how we tune stiffness and damping.", author: "Sana Khan", date: "Apr 30, 2026", read: "5 min" },
    { tag: "Engineering", title: "A token system that survives a rebrand", excerpt: "Primitive, semantic, component — the three layers that let you reskin in an afternoon.", author: "Léo Martin", date: "Apr 18, 2026", read: "7 min" },
    { tag: "Accessibility", title: "Reduced motion without a downgrade", excerpt: "How to honor prefers-reduced-motion and still deliver a premium experience.", author: "Mara Devlin", date: "Apr 2, 2026", read: "5 min" },
    { tag: "Community", title: "What 9,000 sites taught us about scroll", excerpt: "Patterns, surprises, and the metrics that actually moved after launch.", author: "Idris Bello", date: "Mar 20, 2026", read: "8 min" },
    { tag: "Product", title: "Shipping Code Connect for Figma", excerpt: "Keeping design and code in lockstep, one mapped component at a time.", author: "Priya Anand", date: "Mar 6, 2026", read: "4 min" },
  ],
};

/* --------------------------------- Contact -------------------------------- */
export const contact = {
  eyebrow: "Contact",
  title: "Let's talk",
  lede: "Questions about a build, a partnership, or pricing for a bigger team? Tell us a little and we'll get back within one business day.",
  methods: [
    { icon: Mail, title: "Email", value: "hello@aether.studio", href: "mailto:hello@aether.studio" },
    { icon: MessagesSquare, title: "Live chat", value: "In-app, weekdays 9–6 CET", href: "#" },
    { icon: LifeBuoy, title: "Support", value: "Open a support ticket", href: "/support" },
  ],
  topics: ["General question", "Sales & pricing", "Partnership", "Press", "Something else"],
};

/* ---------------------------------- Docs ---------------------------------- */
export const docs = {
  eyebrow: "Documentation",
  title: "Everything you need to ship",
  lede: "From your first scene to a production deploy — clear guides, an API reference, and copy-paste examples.",
  sidebar: [
    {
      group: "Getting started",
      items: ["Introduction", "Quickstart", "Project structure", "Design tokens"],
    },
    {
      group: "The scroll engine",
      items: ["Frame sequences", "useScrollScene", "Procedural scenes", "Performance"],
    },
    {
      group: "Components",
      items: ["Buttons & badges", "Glass & tilt cards", "Sections", "Motion presets"],
    },
    {
      group: "Guides",
      items: ["Reskin in 3 files", "Going to production", "Figma Code Connect", "Accessibility"],
    },
  ],
  cards: [
    { icon: Zap, title: "Quickstart", body: "Clone, install, and run your first scroll scene in under five minutes." },
    { icon: Layers, title: "Design tokens", body: "How primitive, semantic, and component tokens cascade across the kit." },
    { icon: PlayCircle, title: "The frame engine", body: "Preloading, scrubbing, and the performance contract behind the magic." },
    { icon: Palette, title: "Reskin guide", body: "Change three files — tokens, content, scene — to make it your brand." },
  ],
};

/* -------------------------------- Templates ------------------------------- */
export const templates = {
  eyebrow: "Templates",
  title: "Start from something beautiful",
  lede: "Production-ready starting points — every one token-driven, accessible, and reskinnable in minutes.",
  filters: ["All", "Landing", "Product", "Portfolio", "Agency"],
  items: [
    { name: "Nova", category: "Landing", blurb: "A bold product launch with a frame-sequence hero.", tone: "from-[#1d4ed8] to-[#0b1f4d]", badge: "Popular" },
    { name: "Atrium", category: "Portfolio", blurb: "An architectural gallery that guides the scroll.", tone: "from-[#22d3ee] to-[#1d4ed8]" },
    { name: "Pulse", category: "Product", blurb: "A SaaS home with live data illustrations.", tone: "from-[#2f80ff] to-[#101018]" },
    { name: "Studio", category: "Agency", blurb: "A motion-studio site with a signature reel.", tone: "from-[#5b3fe0] to-[#0b1f4d]", badge: "New" },
    { name: "Drive", category: "Landing", blurb: "A campaign page built around one product moment.", tone: "from-[#0ea5e9] to-[#08080c]" },
    { name: "Frame", category: "Portfolio", blurb: "A minimal editorial portfolio with parallax.", tone: "from-[#1f6bf0] to-[#16161f]" },
  ],
};

/* -------------------------------- Community ------------------------------- */
export const community = {
  eyebrow: "Community",
  title: "Build alongside thousands of makers",
  lede: "Swap techniques, show your work, and get unstuck fast. The Aether community is where the scroll-craft happens.",
  channels: [
    { icon: MessagesSquare, title: "Discord", body: "11,400 members trading tips, frames, and feedback in real time.", cta: "Join the server", href: "#" },
    { icon: Code2, title: "GitHub", body: "Star the repo, file issues, and send pull requests. We review fast.", cta: "Open GitHub", href: "#" },
    { icon: AtSign, title: "X / Twitter", body: "Release notes, demos, and the occasional hot take on motion.", cta: "Follow @aether", href: "#" },
    { icon: Video, title: "YouTube", body: "Build-alongs and deep dives, from first scene to production.", cta: "Watch tutorials", href: "#" },
  ],
  stats: [
    { value: "11.4k", label: "Discord members" },
    { value: "320+", label: "Community templates" },
    { value: "48", label: "Contributors" },
  ],
};

/* --------------------------------- Support -------------------------------- */
export const support = {
  eyebrow: "Support",
  title: "How can we help?",
  lede: "Search the docs, browse common topics, or reach a human. Most tickets get a first reply within a few hours.",
  categories: [
    { icon: Rocket, title: "Getting started", body: "Install, scaffold, and ship your first scene." },
    { icon: Boxes, title: "Components & API", body: "Props, patterns, and the scroll engine reference." },
    { icon: Palette, title: "Theming", body: "Tokens, dark mode, and brand reskins." },
    { icon: ShieldCheck, title: "Billing & account", body: "Plans, invoices, seats, and upgrades." },
  ],
  faqs: [
    { q: "How do I upgrade or change my plan?", a: "Open Billing in your dashboard and pick a new plan — changes are prorated and take effect immediately." },
    { q: "Can I use Aether on client projects?", a: "Yes. Every plan allows commercial use. The Team plan removes the Aether badge and unlocks unlimited projects." },
    { q: "Do you offer education or nonprofit discounts?", a: "We do — email support@aether.studio from your institution address and we'll sort you out." },
    { q: "What's your refund policy?", a: "If the first 14 days don't win you over, reply to your receipt and we'll refund you, no forms required." },
  ],
};

/* -------------------------------- Changelog ------------------------------- */
export const changelog = {
  eyebrow: "Changelog",
  title: "What's new in Aether",
  lede: "Every release, in plain language. Subscribe in-app to get these in your inbox.",
  releases: [
    {
      version: "2.4.0",
      date: "Jun 2, 2026",
      tag: "Feature",
      title: "Shaded procedural scenes",
      items: [
        "The hero object now renders with real Lambert + specular + Fresnel lighting for a premium glass look.",
        "New torus-knot tube geometry replaces the old point cloud.",
        "Pointer parallax with eased smoothing on the hero scene.",
      ],
    },
    {
      version: "2.3.0",
      date: "May 18, 2026",
      tag: "Feature",
      title: "Bespoke showcase illustrations",
      items: [
        "Showcase rows now ship real UI mocks — audio player, portfolio, EV dashboard.",
        "Added a glass hover-pill and underline glow to the navbar.",
      ],
    },
    {
      version: "2.2.1",
      date: "Apr 29, 2026",
      tag: "Fix",
      title: "Mobile scroll polish",
      items: [
        "Fixed a rare canvas blur on high-DPR phones.",
        "Reduced hero payload by 18% with tighter frame compression.",
      ],
    },
    {
      version: "2.2.0",
      date: "Apr 10, 2026",
      tag: "Feature",
      title: "Figma Code Connect",
      items: [
        "Map Figma main components to code so design and build stay in sync.",
        "New design-token export for variables and styles.",
      ],
    },
    {
      version: "2.1.0",
      date: "Mar 22, 2026",
      tag: "Improvement",
      title: "Accessibility pass",
      items: [
        "Full prefers-reduced-motion fallbacks across every section.",
        "Visible focus rings and AA contrast on all interactive elements.",
      ],
    },
  ],
};

/* ---------------------------------- Legal --------------------------------- */
export type LegalSection = { heading: string; body: string[] };

export const privacy = {
  eyebrow: "Legal",
  title: "Privacy Policy",
  updated: "Last updated June 1, 2026",
  intro:
    "This policy explains what we collect, why we collect it, and the control you have over your information. We keep it short because privacy shouldn't require a law degree.",
  sections: [
    {
      heading: "What we collect",
      body: [
        "Account details you give us: name, email, and billing information when you subscribe.",
        "Product usage: which features you use and basic device data, so we can fix bugs and improve the experience.",
      ],
    },
    {
      heading: "How we use it",
      body: [
        "To run your account, process payments, and provide support.",
        "To understand what's working and make the product better. We never sell your data.",
      ],
    },
    {
      heading: "Cookies",
      body: [
        "We use a small set of essential cookies to keep you signed in and analytics cookies to count visits. You can opt out of analytics at any time.",
      ],
    },
    {
      heading: "Your rights",
      body: [
        "You can access, export, or delete your data from your dashboard, or by emailing privacy@aether.studio.",
        "We respond to verified requests within 30 days.",
      ],
    },
    {
      heading: "Contact",
      body: ["Questions about privacy? Email privacy@aether.studio and a human will reply."],
    },
  ] as LegalSection[],
};

export const terms = {
  eyebrow: "Legal",
  title: "Terms of Service",
  updated: "Last updated June 1, 2026",
  intro:
    "These terms cover your use of Aether. By using the product you agree to them. We've kept the language plain on purpose.",
  sections: [
    {
      heading: "Using Aether",
      body: [
        "You may use Aether for personal and commercial projects under an active plan.",
        "Don't resell the kit as-is, and don't use it to build anything unlawful.",
      ],
    },
    {
      heading: "Your account",
      body: [
        "You're responsible for keeping your login secure and for activity under your account.",
        "Keep your billing details current so your plan stays active.",
      ],
    },
    {
      heading: "Billing",
      body: [
        "Paid plans renew automatically until cancelled. You can cancel anytime from your dashboard.",
        "We offer a 14-day refund on first purchases — just reply to your receipt.",
      ],
    },
    {
      heading: "Intellectual property",
      body: [
        "You own what you build. We own the underlying kit, engine, and brand.",
      ],
    },
    {
      heading: "Liability",
      body: [
        "Aether is provided as-is. To the extent the law allows, we aren't liable for indirect or incidental damages.",
      ],
    },
  ] as LegalSection[],
};

export type IconCard = { icon: LucideIcon; title: string; body: string };
