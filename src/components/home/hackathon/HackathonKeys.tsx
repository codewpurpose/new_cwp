"use client";

import { useEffect, useRef, useState } from "react";
import type { HackathonScene } from "./keycapScene";

/** Start loading three.js a little before the stage scrolls into view. */
const PRELOAD_MARGIN = "300px";

/**
 * The Three.js keycap animation for the hackathon promo. three.js is loaded
 * only when the stage gets near the screen, drawing stops while it is off
 * screen, and reduced-motion visitors get one still frame. Decorative only:
 * the words it spells are all in the section's own text.
 */
export function HackathonKeys({ className = "" }: { readonly className?: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;
    const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let scene: HackathonScene | null = null;
    let isVisible = false;
    let isDisposed = false;

    const fit = () => scene?.resize(stage.clientWidth, stage.clientHeight);
    const resizeObserver = new ResizeObserver(fit);

    const load = async () => {
      try {
        const { createHackathonScene } = await import("./keycapScene");
        if (isDisposed) return;
        scene = createHackathonScene(canvas, isReducedMotion);
        fit();
        resizeObserver.observe(stage);
        if (isVisible) scene.start();
      } catch (error) {
        console.error("Hackathon animation could not start", error);
        setHasFailed(true);
      }
    };

    let hasStartedLoading = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !hasStartedLoading) {
          hasStartedLoading = true;
          void load();
        }
        if (isVisible) scene?.start();
        else scene?.stop();
      },
      { rootMargin: PRELOAD_MARGIN },
    );
    observer.observe(stage);

    const onPointerMove = (event: PointerEvent) => {
      const box = stage.getBoundingClientRect();
      scene?.setPointer(((event.clientX - box.left) / box.width) * 2 - 1, -(((event.clientY - box.top) / box.height) * 2 - 1));
    };
    const onPointerLeave = () => scene?.setPointer(0, 0);
    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerleave", onPointerLeave);

    return () => {
      isDisposed = true;
      observer.disconnect();
      resizeObserver.disconnect();
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
      scene?.dispose();
    };
  }, []);

  return (
    <div ref={stageRef} aria-hidden="true" className={`home-hack-stage ${className}`}>
      {hasFailed ? (
        <p className="home-hack-fallback">HACK</p>
      ) : (
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      )}
    </div>
  );
}
