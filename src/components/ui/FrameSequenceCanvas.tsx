"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  drawImageCover,
  useScrollScene,
  type SceneDraw,
} from "@/lib/useScrollScene";
import { Preloader } from "./Preloader";
import { cn } from "@/lib/utils";

/**
 * FrameSequenceCanvas — the PRODUCTION engine.
 * Feed it an array of pre-rendered frame URLs (exported from Blender / C4D /
 * After Effects). It preloads every frame behind a real progress bar, pins a
 * canvas, and scrubs the sequence to scroll — the Igloo-style effect.
 *
 * For the asset-free demo, the Hero uses the procedural scene instead.
 *
 * @example
 * const frames = Array.from({ length: 120 }, (_, i) =>
 *   `/frames/frame_${String(i + 1).padStart(4, "0")}.jpg`);
 * <FrameSequenceCanvas frames={frames}><Annotations /></FrameSequenceCanvas>
 */
export function FrameSequenceCanvas({
  frames,
  mobileZoom = 1.3,
  heightClassName = "scroll-stage",
  loaderLabel,
  className,
  children,
}: {
  frames: string[];
  mobileZoom?: number;
  heightClassName?: string;
  loaderLabel?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loadProgress, setLoadProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!frames.length) {
      setLoaded(true);
      return;
    }
    let count = 0;
    const imgs: HTMLImageElement[] = [];
    const bump = () => {
      count += 1;
      setLoadProgress(count / frames.length);
      if (count === frames.length) setLoaded(true);
    };
    frames.forEach((src, i) => {
      const img = new Image();
      img.onload = bump;
      img.onerror = bump;
      img.src = src;
      imgs[i] = img;
    });
    imagesRef.current = imgs;
  }, [frames]);

  const draw = useMemo<SceneDraw>(
    () => (ctx, p, dims) => {
      const imgs = imagesRef.current;
      if (!imgs.length) return;
      const idx = Math.min(imgs.length - 1, Math.floor(p * imgs.length));
      const img = imgs[idx];
      if (img?.complete && img.naturalWidth) {
        const zoom = dims.w < 768 ? mobileZoom : 1;
        drawImageCover(ctx, img, dims.w, dims.h, zoom);
      }
    },
    [mobileZoom],
  );

  useScrollScene({ sectionRef, canvasRef, draw });

  return (
    <section ref={sectionRef} className={cn(heightClassName, "relative")}>
      <div className="sticky-screen overflow-hidden">
        <canvas ref={canvasRef} className="h-full w-full" />
        {children}
        <Preloader
          progress={loadProgress}
          show={!loaded}
          {...(loaderLabel ? { label: loaderLabel } : {})}
        />
      </div>
    </section>
  );
}
