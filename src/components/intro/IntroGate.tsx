"use client";

import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { INTRO_ATTR, INTRO_LIVE_ATTR, INTRO_SEEN_KEY, INTRO_TIMING, type IntroPhase } from "./timing";

// three.js is large, so the film loads only on the visits that play it. If its chunk fails to
// load, render nothing: the clock below still runs, so the wipe and release happen on time.
type IntroScreenProps = { readonly phase: IntroPhase; readonly onStart: () => void };
function NoFilm({ onStart }: IntroScreenProps): ReactNode {
  useEffect(() => {
    onStart();
  }, [onStart]);
  return null;
}
const IntroScreen = lazy(() =>
  import("./IntroScreen").then(
    (module): { default: (props: IntroScreenProps) => ReactNode } => ({ default: module.IntroScreen }),
    () => ({ default: NoFilm }),
  ),
);

/**
 * The longest the loader waits for the film's first frame and the fonts together before it runs
 * its clock anyway. A stalled font or film can never hold the cover and scroll lock up longer.
 */
const READY_TIMEOUT_MS = 4000;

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
        root.removeAttribute(INTRO_LIVE_ATTR);
        markIntroSeen();
      }
      return undefined;
    }
    hasPlayed.current = true;
    root.setAttribute(INTRO_LIVE_ATTR, "");
    root.setAttribute(INTRO_ATTR, phase);
    let isCancelled = false;
    const ready =
      phase === "loading"
        ? Promise.race([Promise.all([filmStarted, document.fonts?.ready]), sleep(READY_TIMEOUT_MS)])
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
