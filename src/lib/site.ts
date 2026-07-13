/* ============================================================================
   SITE CONTENT — single source of truth for copy & data.
   Reskin the demo by editing this file. No copy lives inside components.
   Voice: human, specific, confident. No jargon, no "leverage/synergy/unlock".
   ========================================================================== */

import type { LucideIcon } from "lucide-react";
import {
  Boxes,
  Gauge,
  Layers,
  Wand2,
  Workflow,
  ShieldCheck,
} from "lucide-react";

export const site = {
  name: "Aether",
  domain: "aether.studio",
  tagline: "The 3D engine for teams who sweat the details",
  description:
    "Aether turns a flat brief into a living, scroll-driven 3D experience — design, motion, and code in one place.",
};

export const nav = {
  links: [
    { label: "Product", href: "#features" },
    { label: "Showcase", href: "#showcase" },
    { label: "Process", href: "#process" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
  cta: { label: "Start building", href: "/#cta" },
};

export const hero = {
  eyebrow: "Spatial design, shipped",
  title: ["Build worlds", "that move when", "people scroll"],
  subtitle:
    "Aether renders cinematic 3D on the web without the WebGL headache. Drop in a scene, scrub it with scroll, and ship something people actually remember.",
  primary: { label: "Start building", href: "#cta" },
  secondary: { label: "Watch the reel", href: "#showcase" },
  // Annotation cards that surface over the hero canvas at scroll thresholds.
  annotations: [
    {
      id: "a1",
      show: 0.12,
      hide: 0.34,
      kicker: "Frame-accurate",
      title: "120 frames, zero jank",
      body: "Every frame preloads before the first scroll, so the motion never stutters.",
    },
    {
      id: "a2",
      show: 0.4,
      hide: 0.62,
      kicker: "Runs anywhere",
      title: "Smooth on a three-year-old phone",
      body: "Canvas draws straight to the GPU. No heavy runtime, no dropped frames.",
    },
    {
      id: "a3",
      show: 0.68,
      hide: 0.92,
      kicker: "Yours to shape",
      title: "Swap the scene, keep the magic",
      body: "Bring your own render or use ours. The scroll engine stays the same.",
    },
  ],
};

export const marquee = {
  label: "Trusted by teams shipping at",
  logos: ["Northwind", "Lattice", "Vantage", "Helio", "Cobalt", "Form&Co", "Atlas", "Mercer"],
};

export type Feature = {
  icon: LucideIcon;
  title: string;
  body: string;
  span?: "wide" | "tall";
};

export const features: { eyebrow: string; title: string; subtitle: string; items: Feature[] } = {
  eyebrow: "Why Aether",
  title: "Everything the moment needs, nothing it doesn't",
  subtitle:
    "A focused toolkit for scroll-driven 3D — fast to start, hard to outgrow.",
  items: [
    {
      icon: Boxes,
      title: "Scene, meet scroll",
      body: "Pin a canvas, feed it a frame sequence, and the scene plays as people move down the page. The hard scroll math is already done.",
      span: "wide",
    },
    {
      icon: Gauge,
      title: "Built for 60fps",
      body: "Direct-to-DOM updates and a single render loop keep things buttery, even on mobile Safari.",
    },
    {
      icon: Layers,
      title: "Tokens all the way down",
      body: "Color, type, spacing, and motion live as variables. Change one value, reskin the whole site.",
    },
    {
      icon: Wand2,
      title: "Motion with intent",
      body: "Springs, staggers, and parallax that emerge from the element you touched — not noise for its own sake.",
      span: "tall",
    },
    {
      icon: Workflow,
      title: "Drop-in sections",
      body: "Hero, bento, showcase, pricing, FAQ — every section is a self-contained, accessible component.",
    },
    {
      icon: ShieldCheck,
      title: "Accessible by default",
      body: "Reduced-motion fallbacks, visible focus, real contrast. The polish doesn't cost anyone the experience.",
    },
  ],
};

export const showcase = {
  eyebrow: "In the wild",
  title: "Depth that pulls people through the page",
  subtitle:
    "Parallax layers and pinned scenes that reward the scroll instead of fighting it.",
  items: [
    {
      kind: "audio" as const,
      tag: "Product launch",
      title: "Halo Audio",
      body: "A spinning product hero that assembles itself frame by frame as you scroll.",
      metric: "+38% time on page",
    },
    {
      kind: "portfolio" as const,
      tag: "Brand site",
      title: "Form & Co",
      body: "An architectural fly-through that turns a portfolio into a guided tour.",
      metric: "2.1× scroll depth",
    },
    {
      kind: "ev" as const,
      tag: "Campaign",
      title: "Northwind EV",
      body: "A torque curve you feel — the car powers up as the page does.",
      metric: "+24% test-drive signups",
    },
  ],
};

export const process = {
  eyebrow: "How it works",
  title: "From flat brief to living page in three moves",
  steps: [
    {
      no: "01",
      title: "Bring a scene",
      body: "Render a short loop in Blender, Cinema 4D, or After Effects — or start from one of ours. 90–120 frames is the sweet spot.",
    },
    {
      no: "02",
      title: "Wire the scroll",
      body: "Point the engine at your frames and set the pin length. The canvas scrubs itself as people scroll. No timeline wrangling.",
    },
    {
      no: "03",
      title: "Skin and ship",
      body: "Edit the tokens to match your brand, drop in copy, and deploy. The motion stays smooth wherever it lands.",
    },
  ],
};

export const stats = {
  items: [
    { value: "120", suffix: "fps-ready", label: "frame sequences preloaded before first paint" },
    { value: "<2.5", suffix: "MB", label: "median hero payload after compression" },
    { value: "98", suffix: "/100", label: "typical Lighthouse performance on desktop" },
    { value: "11", suffix: "sections", label: "drop-in, accessible, token-driven blocks" },
  ],
};

export const testimonials = {
  eyebrow: "Said out loud",
  title: "Teams stop scrolling past their own sites",
  items: [
    {
      quote:
        "We shipped a scroll experience in a week that our agency quoted six figures for. The motion is the part everyone screenshots.",
      name: "Mara Devlin",
      role: "Head of Brand, Northwind",
    },
    {
      quote:
        "It's the first 3D site we've built that didn't melt a phone. Our bounce rate dropped the day it went live.",
      name: "Tobias Frank",
      role: "Design Lead, Lattice",
    },
    {
      quote:
        "The token system meant our rebrand was a half-day, not a quarter. Everything just re-themed.",
      name: "Priya Anand",
      role: "Founder, Form & Co",
    },
  ],
};

export const pricing = {
  eyebrow: "Pricing",
  title: "Start free. Pay when it ships.",
  subtitle: "Every plan includes the full scroll engine and design-token system.",
  plans: [
    {
      name: "Studio",
      price: "$0",
      cadence: "/forever",
      blurb: "For solo builders and side projects.",
      features: ["1 live project", "Full section library", "Community support", "Aether badge"],
      cta: "Start free",
      featured: false,
    },
    {
      name: "Team",
      price: "$39",
      cadence: "/mo",
      blurb: "For teams shipping client work.",
      features: [
        "Unlimited projects",
        "Remove Aether badge",
        "Figma + Code Connect sync",
        "Priority support",
        "Custom frame pipelines",
      ],
      cta: "Start 14-day trial",
      featured: true,
    },
    {
      name: "Scale",
      price: "Let's talk",
      cadence: "",
      blurb: "For brands with serious traffic.",
      features: ["SSO + roles", "SLA & uptime guarantee", "Dedicated render support", "Onboarding workshop"],
      cta: "Book a call",
      featured: false,
    },
  ],
};

export const faq = {
  eyebrow: "Questions",
  title: "The things people ask before they commit",
  items: [
    {
      q: "Do I need to know Three.js or WebGL?",
      a: "No. The signature effect is a pre-rendered frame sequence scrubbed by scroll — it looks like real-time 3D but runs as fast as an image. You only reach for WebGL if you need the scene to react to the mouse.",
    },
    {
      q: "Will it actually be smooth on phones?",
      a: "Yes. Frames preload behind a real progress bar, the canvas draws directly to the GPU, and we scale for device pixel ratio. On mobile the scene zooms slightly so it reads well on a small screen.",
    },
    {
      q: "How do I make it match my brand?",
      a: "Edit one file of design tokens — color, type, spacing, radius, and motion. Every component reads from those variables, so a reskin takes minutes, not days.",
    },
    {
      q: "What if someone has motion sensitivity?",
      a: "The whole kit honors prefers-reduced-motion. Animations collapse to instant states, smooth scroll switches off, and the content stays fully usable.",
    },
    {
      q: "Can I hand this to my developers?",
      a: "That's the point. It's typed React, token-driven CSS, and a Figma design system linked through Code Connect — so design and code never drift apart.",
    },
  ],
};

export const finalCta = {
  eyebrow: "Ready when you are",
  title: "Give people a reason to keep scrolling",
  subtitle:
    "Spin up a scroll-driven 3D site today. Free to start, smooth on everything, yours to brand.",
  primary: { label: "Start building", href: "/contact" },
  secondary: { label: "Talk to us", href: "/contact" },
};

export const footer = {
  blurb: "The 3D engine for teams who sweat the details.",
  columns: [
    {
      title: "Product",
      links: [
        { label: "Features", href: "/#features" },
        { label: "Showcase", href: "/#showcase" },
        { label: "Pricing", href: "/#pricing" },
        { label: "Changelog", href: "/changelog" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "Careers", href: "/careers" },
        { label: "Blog", href: "/blog" },
        { label: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Docs", href: "/docs" },
        { label: "Templates", href: "/templates" },
        { label: "Community", href: "/community" },
        { label: "Support", href: "/support" },
      ],
    },
  ],
  social: [
    { label: "X", href: "#" },
    { label: "GitHub", href: "#" },
    { label: "Dribbble", href: "#" },
  ],
  legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
};
