"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { INTRO_ATTR, INTRO_SEEN_KEY, INTRO_TIMING, type IntroPhase } from "./timing";

// three.js is large, so the film loads only on the visits that play it.
const IntroScreen = lazy(() => import("./IntroScreen").then((module) => ({ default: module.IntroScreen })));

/** How long to wait for the film's first frame before running the clock anyway. */
const FILM_START_TIMEOUT_MS = 4000;

const sleep = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

function readStartPhase(): IntroPhase {
  return document.documentElement.getAttribute(INTRO_ATTR) === "loading" ? "loading" : "done";
}

function markIntroSeen(): void {
  try {
    window.sessionStorage.setItem(INTRO_SEEN_KEY, "1");
  } catch {
    // Storage blocked: the intro plays again next time, which is harmless.
  }
}

let markFilmStarted: () => void = () => undefined;
/** Resolves when the film shows its first frame (or reports there is no WebGL). */
const filmStarted = new Promise<void>((resolve) => {
  markFilmStarted = resolve;
});
const signalFilmStarted = () => markFilmStarted();

/**
 * Plays the first-visit entrance when the boot script in <head> asked for it. The phase is
 * mirrored onto <html data-intro> so plain CSS can hold the page still, keep the night cover up
 * and start the headline's rise exactly as the wipe begins.
 */
export function IntroGate() {
  const [phase, setPhase] = useState<IntroPhase>("done");
  // Only a played intro clears the flag: the first "done" render must not lift the cover early.
  const hasPlayed = useRef(false);

  // Read the boot script's decision after hydration, so the server and client render the same.
  useEffect(() => {
    if (readStartPhase() !== "loading") return undefined;
    const frame = window.requestAnimationFrame(() => setPhase("loading"));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (phase === "done") {
      if (hasPlayed.current) {
        root.removeAttribute(INTRO_ATTR);
        markIntroSeen();
      }
      return undefined;
    }
    hasPlayed.current = true;
    root.setAttribute(INTRO_ATTR, phase);
    let isCancelled = false;
    const ready =
      phase === "loading"
        ? Promise.all([Promise.race([filmStarted, sleep(FILM_START_TIMEOUT_MS)]), document.fonts?.ready])
        : Promise.resolve();
    void ready.then(() => sleep(INTRO_TIMING[phase])).then(() => {
      if (!isCancelled) setPhase(phase === "loading" ? "wipe" : "done");
    });
    return () => {
      isCancelled = true;
    };
  }, [phase]);

  if (phase === "done") return null;
  return (
    <Suspense fallback={null}>
      <IntroScreen phase={phase} onStart={signalFilmStarted} />
    </Suspense>
  );
}
