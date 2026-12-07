"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { CwpLogo } from "@/components/icons";
import { startIntroScene } from "./scene";
import { INTRO_TIMING, type IntroPhase } from "./timing";

/** Slow start, quick middle, slow finish: reads like something actually loading. */
const COUNT_EASE = [0.65, 0, 0.35, 1] as const;
const WIPE = { duration: 1.05, ease: [0.76, 0, 0.24, 1] } as const;
/** The film's frame, as a slanted edge: fully covering, then swept off past the left side. */
const CLIP_SHOWN = "polygon(0% 0%, 130% 0%, 115% 100%, 0% 100%)";
const CLIP_GONE = "polygon(0% 0%, -15% 0%, -30% 100%, 0% 100%)";

/** A big serif number that counts from 0 to 100 over the loader's time. */
function Counter({ className }: { className: string }) {
  const count = useMotionValue(0);
  const shown = useTransform(count, (value) => String(Math.round(value)));
  useEffect(() => {
    const controls = animate(count, 100, { duration: INTRO_TIMING.loading / 1000, ease: COUNT_EASE });
    return () => controls.stop();
  }, [count]);
  return <motion.span className={`intro-counter ${className}`}>{shown}</motion.span>;
}

/** The 3D film on a full-screen canvas. Reports when it shows a frame, or that WebGL is missing. */
function Film({ onStart, onFail }: { onStart: () => void; onFail: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    let stop: () => void;
    try {
      stop = startIntroScene(canvas);
    } catch (error) {
      // No WebGL (or the scene failed to build): fall back to the plain counter screen.
      console.error("CWP intro: 3D film unavailable", error);
      onFail();
      return undefined;
    }
    onStart();
    return stop;
  }, [onStart, onFail]);
  return <canvas ref={ref} className="absolute inset-0 h-full w-full" />;
}

/**
 * The loader: three wooden type blocks rise out of the dark as the CWP mark, < ♥ >, then drop
 * away as the camera pushes in, with a 0-100 counter; then the screen is swept off on a slant with a forest panel
 * behind. Without WebGL it is a plain cream screen with the counter. Decorative: the page
 * underneath is already in the DOM for screen readers.
 */
export function IntroScreen({ phase, onStart }: { phase: IntroPhase; onStart: () => void }) {
  const [hasFilm, setHasFilm] = useState(true);
  const [handleFail] = useState(() => () => {
    setHasFilm(false);
    onStart();
  });
  const isLeaving = phase !== "loading";

  return (
    <div aria-hidden="true" className="intro-screen pointer-events-none fixed inset-0 z-[90] overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-[var(--home-forest)]"
        initial={{ clipPath: CLIP_SHOWN }}
        animate={{ clipPath: isLeaving ? CLIP_GONE : CLIP_SHOWN }}
        transition={{ ...WIPE, delay: isLeaving ? 0.1 : 0 }}
      />
      <motion.div
        className={`absolute inset-0 ${hasFilm ? "intro-film" : "intro-plain"}`}
        initial={{ clipPath: CLIP_SHOWN }}
        animate={{ clipPath: isLeaving ? CLIP_GONE : CLIP_SHOWN }}
        transition={WIPE}
      >
        {hasFilm && <Film onStart={onStart} onFail={handleFail} />}
        <div className="absolute inset-0 mx-auto flex w-full max-w-[85rem] flex-col justify-between px-5 py-8 md:px-10 md:py-10">
          <motion.div
            className="intro-mark"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
          >
            <CwpLogo />
          </motion.div>
          <div className="flex items-end justify-between gap-6">
            <Counter className={hasFilm ? "text-[clamp(3.5rem,9vw,7.5rem)]" : "text-[clamp(7rem,26vw,22rem)]"} />
            <span className="home-label mb-2 intro-caption">Free coding education</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
