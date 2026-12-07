"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { KodaClip, type KodaClipName } from "./KodaClip";

/**
 * Koda living on the page: tucked behind the top edge of a band (the band must
 * sit above it, e.g. `relative z-[1]`), popping up as it scrolls into view and
 * wandering sideways while you scroll past. Place it inside a `relative`
 * wrapper that holds the band. Decorative, so hidden from screen readers.
 */
export function KodaPeek({
  clip,
  className = "",
  drift = 70,
  isRising = true,
  isEager = false,
  children,
}: {
  readonly clip: KodaClipName;
  /** Position and size: Tailwind classes such as `left-8 [--koda-w:9rem]`. */
  readonly className?: string;
  /** How far (px) Koda wanders left and right across one pass of the screen. */
  readonly drift?: number;
  /** Pop up from behind the edge on the way in. Off for Koda in the first screen. */
  readonly isRising?: boolean;
  readonly isEager?: boolean;
  /** Optional speech bubble, positioned by its own classes. */
  readonly children?: ReactNode;
}) {
  const anchorRef = useRef<HTMLDivElement>(null);
  const isReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: anchorRef, offset: ["start end", "end start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 22, mass: 0.5 });
  const x = useTransform(progress, [0, 1], [-drift, drift]);
  const y = useTransform(progress, [0.08, 0.32], isRising ? ["62%", "0%"] : ["0%", "0%"]);
  const rotate = useTransform(progress, [0, 0.5, 1], [-5, 0, 5]);

  return (
    <div ref={anchorRef} aria-hidden="true" className={`koda-peek ${className}`}>
      <motion.div style={isReducedMotion ? undefined : { x, y, rotate }} className="origin-bottom">
        <KodaClip name={clip} isEager={isEager} />
      </motion.div>
      {children}
    </div>
  );
}
