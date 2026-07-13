# Asset Manifest & Prompt Packs

> Everything visual the site needs, plus **ready-to-paste prompts** for the browser AI generators. House rule: one art director, one render engine — every asset must look like it came from the same studio. Seed later assets with earlier renders to lock identity. No floating stock spheres, no lens flares, no mismatched lighting.

Art direction reference: [`art-direction.md`](./art-direction.md). Palette: near-black `#08080C`, blue `#2F80FF` → azure `#1D4ED8`, cyan glow `#22D3EE`, warm white `#F4F4F6`.

## Manifest
| ID | Asset | Format | Where | Status |
|---|---|---|---|---|
| A1 | Hero 3D subject (sphere↔knot object) | Procedural canvas | Hero | ✅ shipped (no asset needed) |
| A1b | Hero subject — rendered alternative | 120× JPG `frame_0001…` 1920×1080 | `FrameSequenceCanvas` | ⏳ optional upgrade |
| A2 | Header loop video | MP4 (H.264) + WebM, ≤2.5MB, 4–8s | optional hero bg | ⏳ |
| A3 | Section 3D icons (×6) | PNG 512², transparent | Bento | ⏳ (currently line icons) |
| A4 | OG / social image | PNG 1200×630 | metadata | ⏳ |
| A5 | Showcase case visuals (×3) | PNG/MP4 | Showcase | ⏳ (currently CSS mock) |

> The demo runs fully without A1b–A5 (procedural scene + CSS visuals). These prompt packs upgrade it to bespoke renders while holding the visual language.

---

## A1b — Hero subject (nano banana / Gemini 2.5 Flash Image)
**Goal:** a single hero object that matches the procedural scene's spirit, to render as a 120-frame turntable.

> A single abstract 3D object floating in a pitch-black studio void (#08080C). The object is a glowing wireframe-and-particle sphere mid-morph into a torus knot, built from hundreds of fine luminous points. Material: dark glass core with emissive edges. Lighting: one soft top-center key light, deep falloff, subtle volumetric haze. Color: electric blue (#2F80FF) cores transitioning to cyan (#22D3EE) on the nearest points; faint azure rim light. Mood: cinematic, premium, restrained — like a darkened motion-design studio. Composition: centered, generous negative space, shallow depth of field, gentle bloom. Editorial product-render quality, matte finish, no text, no background props. 16:9.

**Turntable note (for the frame sequence):** render 120 frames of a slow 360° Y rotation + slight sphere→knot morph, 1920×1080, JPG q82, name `frame_0001.jpg…frame_0120.jpg`, drop in `/public/frames/`. In Google AI Studio set **aspect ratio 16:9** and **resolution 4K** in the right panel (the prompt alone won't set dimensions).

## A2 — Header loop video (Veo 3 / Kling / Runway)
**Seed the first frame with the A1b render so identity matches.**

> Seamless 6-second loop, muted. The glowing blue-to-cyan particle object slowly rotates and breathes in a black studio void. One soft top light, volumetric haze drifting, faint bloom pulsing with the rotation. Camera: an almost imperceptible slow push-in. No cuts, no text, no people. Premium motion-studio mood; loop must be invisible (start frame = end frame).

Output: MP4 (H.264) + WebM fallback, poster frame exported, target **< 2.5MB**, `loop muted playsInline autoplay`, with a 30% dark overlay if used behind text.

## A3 — Section 3D icons (Thiings-style, nano banana)
Render six on the **same** lighting rig so they read as a family.

> A single minimalist 3D icon, isometric, floating on transparent background. Soft matte dark-glass material with a thin emissive blue (#2F80FF) edge and a cyan (#22D3EE) accent. One soft top-left key light, gentle contact shadow. Subject: «{layers / gauge / cube-stack / wand / workflow-nodes / shield}». Consistent 35° camera, consistent scale, premium product-render quality, no text. 1:1, 512px, transparent PNG.

## A4 — OG / social image
> A 1200×630 social card on near-black (#08080C). Left: the wordmark "Aether" in warm white + tagline "Build worlds that move when people scroll" in a smaller muted weight. Right: the glowing blue-to-cyan particle object, single top light, soft bloom. Generous margins, editorial spacing, no clutter. Matches the site hero exactly.

## A5 — 3D parallax plan (code, not asset)
Where depth pays off, layer 2–3 translucent planes that drift at different scroll rates (already implemented in `ParallaxShowcase` via `useScroll`/`useTransform`). For a heavier hero parallax, split the A1b render into foreground/subject/background PNGs and map each layer's `y` to scroll at 0.1 / 0.3 / 0.6 rates. Keep total parallax travel ≤ 80px so it reads as depth, not drift. Reference study: https://neuform.ai/community/tag/threejs

## Consistency checklist
- [ ] Same black value (#08080C) in every asset background
- [ ] Same single top-center key light direction
- [ ] Blue→cyan ramp, no other hues
- [ ] No lens flares, no stock spheres, no text baked into renders
- [ ] Later assets seeded from the hero render to lock identity
- [ ] Exported at the documented sizes/formats and compressed
