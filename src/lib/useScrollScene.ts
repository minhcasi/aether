"use client";

import { useEffect } from "react";
import { clamp } from "./utils";

export type SceneDims = { w: number; h: number; dpr: number };

/** Draw callback: paint one frame given scroll progress (0..1) and elapsed time (s). */
export type SceneDraw = (
  ctx: CanvasRenderingContext2D,
  progress: number,
  dims: SceneDims,
  time: number,
) => void;

/**
 * useScrollScene — the shared scroll-driver behind the frame-sequence hero.
 *
 * Performance contract (do not break):
 *  - DPR-aware canvas sizing (capped at 2 for fill-rate).
 *  - Draws via a single RAF loop, gated by an IntersectionObserver so it only
 *    runs while the stage is on screen.
 *  - Never touches React state. Annotation/text updates happen in `onProgress`,
 *    which the caller must keep cheap (diff-and-skip).
 *  - Honors prefers-reduced-motion: no idle animation, redraw on scroll only.
 */
export function useScrollScene({
  sectionRef,
  canvasRef,
  draw,
  onProgress,
}: {
  sectionRef: React.RefObject<HTMLElement | null>;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  draw: SceneDraw;
  onProgress?: (progress: number) => void;
}) {
  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let dims: SceneDims = { w: 0, h: 0, dpr: 1 };
    let rafId = 0;
    let ticking = false;
    let inView = true;
    let start = performance.now();
    let lastProgress = -1;

    const progressNow = () => {
      const rect = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - window.innerHeight;
      return clamp(-rect.top / Math.max(1, scrollable));
    };

    const paint = (p: number, time: number) => {
      ctx.setTransform(dims.dpr, 0, 0, dims.dpr, 0, 0);
      ctx.clearRect(0, 0, dims.w, dims.h);
      draw(ctx, p, dims, time);
      if (onProgress && p !== lastProgress) {
        lastProgress = p;
        onProgress(p);
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      dims = { w, h, dpr };
      paint(progressNow(), (performance.now() - start) / 1000);
    };

    // --- Animated path (default): continuous RAF while in view ---
    const loop = () => {
      if (inView) paint(progressNow(), (performance.now() - start) / 1000);
      rafId = requestAnimationFrame(loop);
    };

    // --- Reduced-motion path: redraw on scroll only, no idle animation ---
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        paint(progressNow(), 0);
        ticking = false;
      });
    };

    resize();
    window.addEventListener("resize", resize);

    let io: IntersectionObserver | null = null;
    if (reduce) {
      window.addEventListener("scroll", onScroll, { passive: true });
    } else {
      io = new IntersectionObserver(
        ([entry]) => {
          inView = entry.isIntersecting;
        },
        { rootMargin: "200px" },
      );
      io.observe(section);
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      if (io) io.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, [sectionRef, canvasRef, draw, onProgress]);
}

/** Draw an image with object-fit: cover semantics, optionally zoomed (mobile). */
export function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement | HTMLCanvasElement,
  w: number,
  h: number,
  zoom = 1,
) {
  const iw = "naturalWidth" in img ? img.naturalWidth : img.width;
  const ih = "naturalHeight" in img ? img.naturalHeight : img.height;
  if (!iw || !ih) return;
  const imgRatio = iw / ih;
  const canvasRatio = w / h;
  let dw: number;
  let dh: number;
  if (canvasRatio > imgRatio) {
    dw = w;
    dh = w / imgRatio;
  } else {
    dh = h;
    dw = h * imgRatio;
  }
  dw *= zoom;
  dh *= zoom;
  ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
}
