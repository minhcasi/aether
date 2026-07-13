import { clamp, lerp, mapRange } from "./utils";
import type { SceneDraw } from "./useScrollScene";

/* ============================================================================
   PROCEDURAL HERO SCENE
   A shaded 3D object that morphs sphere <-> torus-knot TUBE as you scroll.
   Every surface point is lit with Lambert diffuse + specular glint + Fresnel
   rim, then composited in two passes (solid body + additive bloom) so it reads
   like premium glass/chrome. No external assets; deterministic by scroll, with
   idle drift, breathing, and pointer parallax via `time`/`pointer`.
   ========================================================================== */

const TAU = Math.PI * 2;

type Vec3 = { x: number; y: number; z: number };

function fibonacciSphere(n: number): Vec3[] {
  const pts: Vec3[] = [];
  const phi = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const radius = Math.sqrt(1 - y * y);
    const theta = phi * i;
    pts.push({ x: Math.cos(theta) * radius, y, z: Math.sin(theta) * radius });
  }
  return pts;
}

function sub(a: Vec3, b: Vec3): Vec3 {
  return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z };
}
function cross(a: Vec3, b: Vec3): Vec3 {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}
function normalize(a: Vec3): Vec3 {
  const l = Math.hypot(a.x, a.y, a.z) || 1;
  return { x: a.x / l, y: a.y / l, z: a.z / l };
}

function knotPoint(t: number, p = 2, q = 3): Vec3 {
  const r = (Math.cos(q * t) + 2.2) * 0.42;
  return {
    x: r * Math.cos(p * t),
    y: r * Math.sin(p * t),
    z: -Math.sin(q * t) * 0.42,
  };
}

/**
 * A solid torus-knot TUBE — a real surface with outward normals, so it shades
 * like a premium glass/chrome object instead of reading as a thin wire.
 * Returns `segments * ring` points with matching outward normals.
 */
function torusKnotTube(
  segments: number,
  ring: number,
  scale: number,
  tubeR: number,
): { pos: Vec3[]; nrm: Vec3[] } {
  const pos: Vec3[] = [];
  const nrm: Vec3[] = [];
  for (let i = 0; i < segments; i++) {
    const t = (i / segments) * TAU;
    const P = knotPoint(t);
    const T = normalize(sub(knotPoint(t + 0.001), P)); // tangent
    let N = cross(T, { x: 0, y: 0, z: 1 });
    if (Math.hypot(N.x, N.y, N.z) < 1e-4) N = cross(T, { x: 0, y: 1, z: 0 });
    N = normalize(N);
    const B = normalize(cross(T, N));
    for (let j = 0; j < ring; j++) {
      const a = (j / ring) * TAU;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const dir = {
        x: N.x * ca + B.x * sa,
        y: N.y * ca + B.y * sa,
        z: N.z * ca + B.z * sa,
      };
      pos.push({
        x: (P.x + dir.x * tubeR) * scale,
        y: (P.y + dir.y * tubeR) * scale,
        z: (P.z + dir.z * tubeR) * scale,
      });
      nrm.push(dir); // outward unit normal
    }
  }
  return { pos, nrm };
}

const easeInOut = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

export function createParticleScene(opts?: {
  count?: number;
  accent?: [number, number, number];
  glow?: [number, number, number];
  /** Live pointer in normalized -1..1 (mutated externally) for subtle parallax. */
  pointer?: { x: number; y: number };
}): SceneDraw {
  const accent = opts?.accent ?? [47, 128, 255]; // --brand-500 (electric blue)
  const glow = opts?.glow ?? [34, 211, 238]; // --glow-400 (cyan)
  const pointer = opts?.pointer;

  // Surface density adapts to the device at creation time.
  const small = typeof window !== "undefined" && window.innerWidth < 768;
  const ring = small ? 9 : 18;
  const segments = small ? 120 : 200;
  const count = segments * ring;

  // Sphere surface — position doubles as the outward normal (unit vectors).
  const sphere = fibonacciSphere(count);
  const sphereN = sphere;
  // Knot tube surface with matching outward normals.
  const { pos: knot, nrm: knotN } = torusKnotTube(segments, ring, 0.62, 0.3);

  // Background dust for parallax depth.
  const DUST = 130;
  const dust = Array.from({ length: DUST }, () => ({
    x: Math.random() * 2 - 1,
    y: Math.random() * 2 - 1,
    z: Math.random(),
    t: Math.random() * TAU,
  }));

  // Scratch buffer reused every frame (no per-frame allocation).
  const buf = Array.from({ length: count }, () => ({
    px: 0,
    py: 0,
    z: 0,
    r: 0,
    g: 0,
    b: 0,
    aBody: 0,
    rBody: 0,
    spec: 0,
    fres: 0,
  }));

  // Fixed key light + half-vector (view = +z toward camera).
  const L = normalize({ x: -0.4, y: 0.62, z: 0.68 });
  const H = normalize({ x: L.x, y: L.y, z: L.z + 1 });
  const bodyDark = [10, 24, 60]; // deep azure body — gives the form depth
  const specCol = [222, 238, 255]; // cool white glint

  // Smoothed pointer for buttery parallax.
  let smx = 0;
  let smy = 0;

  return function draw(ctx, progress, { w, h }, time) {
    const isMobile = w < 768;
    const cx = w / 2;
    const cy = h * 0.5;
    const baseR = Math.min(w, h) * (isMobile ? 0.42 : 0.36);
    const morph = easeInOut(progress);

    smx += ((pointer?.x ?? 0) - smx) * 0.06;
    smy += ((pointer?.y ?? 0) - smy) * 0.06;

    // Rotation: scroll-driven + slow idle drift + subtle pointer parallax.
    const angY = progress * TAU * 0.85 + time * 0.1 + 0.6 + smx * 0.42;
    const angX = Math.sin(progress * Math.PI) * 0.5 + 0.28 + smy * 0.3;
    const cosY = Math.cos(angY);
    const sinY = Math.sin(angY);
    const cosX = Math.cos(angX);
    const sinX = Math.sin(angX);
    const fov = 3.6;
    const breathe = 1 + Math.sin(time * 0.55) * 0.014;
    const pulse = 0.5 + 0.5 * Math.sin(time * 1.0);

    // ---- Ambient background (additive) ----
    ctx.globalCompositeOperation = "lighter";

    for (let i = 0; i < DUST; i++) {
      const dz = dust[i].z;
      const par = 8 + dz * 30;
      const dx = cx + dust[i].x * w * 0.55 + smx * par;
      const dy = cy + dust[i].y * h * 0.55 + smy * par;
      const tw = 0.35 + 0.65 * Math.sin(dust[i].t + time * (0.4 + dz));
      ctx.fillStyle = `rgba(${glow[0]},${glow[1]},${glow[2]},${clamp(0.04 + dz * 0.13) * tw})`;
      ctx.beginPath();
      ctx.arc(dx, dy, 0.4 + dz, 0, TAU);
      ctx.fill();
    }

    // Volumetric glow behind the object.
    const coreR = baseR * (1.05 + pulse * 0.12);
    const grad = ctx.createRadialGradient(cx, cy - baseR * 0.05, 0, cx, cy, coreR);
    grad.addColorStop(0, `rgba(${glow[0]},${glow[1]},${glow[2]},${0.15 + pulse * 0.07})`);
    grad.addColorStop(0.5, `rgba(${accent[0]},${accent[1]},${accent[2]},0.07)`);
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, coreR, 0, TAU);
    ctx.fill();

    // ---- Project + shade every surface point ----
    for (let i = 0; i < count; i++) {
      const px0 = lerp(sphere[i].x, knot[i].x, morph) * breathe;
      const py0 = lerp(sphere[i].y, knot[i].y, morph) * breathe;
      const pz0 = lerp(sphere[i].z, knot[i].z, morph) * breathe;
      // morph + renormalize the normal
      let nx0 = lerp(sphereN[i].x, knotN[i].x, morph);
      let ny0 = lerp(sphereN[i].y, knotN[i].y, morph);
      let nz0 = lerp(sphereN[i].z, knotN[i].z, morph);
      const nl = Math.hypot(nx0, ny0, nz0) || 1;
      nx0 /= nl;
      ny0 /= nl;
      nz0 /= nl;
      // rotate position (Y then X)
      const x1 = px0 * cosY - pz0 * sinY;
      const z1 = px0 * sinY + pz0 * cosY;
      const y2 = py0 * cosX - z1 * sinX;
      const z2 = py0 * sinX + z1 * cosX;
      // rotate the normal the same way (X stays after Y rot's x is nx1)
      const nx1 = nx0 * cosY - nz0 * sinY;
      const nz1 = nx0 * sinY + nz0 * cosY;
      const ny2 = ny0 * cosX - nz1 * sinX;
      const nz2 = ny0 * sinX + nz1 * cosX;
      const depth = fov / (fov - z2);

      // lighting
      const facing = nz2 > 0 ? nz2 : 0; // n·V
      const diff = Math.max(0, nx1 * L.x + ny2 * L.y + nz2 * L.z);
      const fres = Math.pow(1 - facing, 3); // silhouette glow
      const ndoth = Math.max(0, nx1 * H.x + ny2 * H.y + nz2 * H.z);
      const spec = Math.pow(ndoth, 34); // tight glass glint
      const dN = clamp(mapRange(z2, -1.4, 1.4, 0, 1)); // 0 far .. 1 near
      const fog = lerp(0.6, 1, dN);

      const bp = buf[i];
      bp.r = Math.min(
        255,
        (bodyDark[0] * 0.5 + accent[0] * diff * 0.9 + glow[0] * fres * 0.85 + specCol[0] * spec) * fog,
      );
      bp.g = Math.min(
        255,
        (bodyDark[1] * 0.5 + accent[1] * diff * 0.9 + glow[1] * fres * 0.85 + specCol[1] * spec) * fog,
      );
      bp.b = Math.min(
        255,
        (bodyDark[2] * 0.5 + accent[2] * diff * 0.9 + glow[2] * fres * 0.85 + specCol[2] * spec) * fog,
      );
      bp.px = cx + x1 * baseR * depth;
      bp.py = cy + y2 * baseR * depth;
      bp.z = z2;
      bp.aBody = clamp(0.32 + facing * 0.68);
      // discs grow slightly as the knot tube forms, so it reads solid not sparse
      bp.rBody = (2.8 + facing * 2.6) * depth * (1 + morph * 0.5) * (isMobile ? 0.9 : 1);
      bp.spec = spec;
      bp.fres = fres;
    }

    // far -> near
    buf.sort((a, b) => a.z - b.z);

    // ---- Pass 1: solid shaded body (source-over builds real form) ----
    ctx.globalCompositeOperation = "source-over";
    for (let k = 0; k < count; k++) {
      const pt = buf[k];
      ctx.fillStyle = `rgba(${pt.r | 0},${pt.g | 0},${pt.b | 0},${pt.aBody})`;
      ctx.beginPath();
      ctx.arc(pt.px, pt.py, pt.rBody, 0, TAU);
      ctx.fill();
    }

    // ---- Pass 2: Fresnel rim + specular bloom (additive) ----
    ctx.globalCompositeOperation = "lighter";
    for (let k = 0; k < count; k++) {
      const pt = buf[k];
      if (pt.fres < 0.05 && pt.spec < 0.05) continue;
      if (pt.fres > 0.05) {
        ctx.fillStyle = `rgba(${glow[0]},${glow[1]},${glow[2]},${clamp(pt.fres * 0.16)})`;
        ctx.beginPath();
        ctx.arc(pt.px, pt.py, pt.rBody * 2.6, 0, TAU);
        ctx.fill();
      }
      if (pt.spec > 0.1) {
        // hot glass glint + subtle chromatic split
        ctx.fillStyle = `rgba(255,255,255,${clamp(pt.spec)})`;
        ctx.beginPath();
        ctx.arc(pt.px, pt.py, pt.rBody * 0.7, 0, TAU);
        ctx.fill();
        if (!isMobile) {
          ctx.fillStyle = `rgba(${glow[0]},${glow[1]},${glow[2]},${clamp(pt.spec * 0.5)})`;
          ctx.beginPath();
          ctx.arc(pt.px + 1.2, pt.py, pt.rBody * 0.55, 0, TAU);
          ctx.fill();
          ctx.fillStyle = `rgba(${accent[0]},${accent[1]},${accent[2]},${clamp(pt.spec * 0.5)})`;
          ctx.beginPath();
          ctx.arc(pt.px - 1.2, pt.py, pt.rBody * 0.55, 0, TAU);
          ctx.fill();
        }
      }
    }

    // ---- Orbital rings (2, elegant, additive) ----
    for (let r = 0; r < 2; r++) {
      const radius = baseR * (1.32 + r * 0.3);
      const tilt = angX + r * 0.5;
      ctx.lineWidth = r === 0 ? 1.3 : 0.9;
      ctx.strokeStyle = `rgba(${glow[0]},${glow[1]},${glow[2]},${0.09 - r * 0.03})`;
      ctx.beginPath();
      for (let s = 0; s <= 100; s++) {
        const a = (s / 100) * TAU;
        const rx = Math.cos(a) * radius;
        const rz = Math.sin(a) * radius;
        const x1 = rx * cosY - rz * sinY;
        const z1b = rx * sinY + rz * cosY;
        const y2 = -z1b * Math.sin(tilt);
        const z2b = z1b * Math.cos(tilt);
        const depth = fov / (fov - z2b / baseR);
        const px = cx + x1 * depth;
        const py = cy + y2 * depth;
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }

    // ---- Ground contact glow (premium grounding) ----
    const gy = cy + baseR * 1.06;
    const gg = ctx.createRadialGradient(cx, gy, 0, cx, gy, baseR * 0.9);
    gg.addColorStop(0, `rgba(${accent[0]},${accent[1]},${accent[2]},0.13)`);
    gg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.save();
    ctx.translate(cx, gy);
    ctx.scale(1.7, 0.3);
    ctx.translate(-cx, -gy);
    ctx.fillStyle = gg;
    ctx.beginPath();
    ctx.arc(cx, gy, baseR * 0.9, 0, TAU);
    ctx.fill();
    ctx.restore();

    ctx.globalCompositeOperation = "source-over";
  };
}
