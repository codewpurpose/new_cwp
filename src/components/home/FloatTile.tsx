"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/** How far down the page the drift runs, in px of scroll. */
const DRIFT_RANGE = 900;

/**
 * A render tile that floats over the hero and drifts at its own speed as you scroll, so the
 * collage reads as layers at different depths. The entrance is CSS (.home-tile), so the tile
 * shows without JavaScript; the drift stops under reduced motion.
 */
export function FloatTile({
  speed,
  order,
  className,
  children,
}: {
  /** Drift in px over the first screen of scrolling; negative rises, positive sinks. */
  readonly speed: number;
  /** Position in the entrance stagger. */
  readonly order: number;
  readonly className: string;
  readonly children: ReactNode;
}) {
  const isReduced = useReducedMotion() ?? false;
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, DRIFT_RANGE], [0, isReduced ? 0 : speed]);
  return (
    <motion.div aria-hidden="true" style={{ y }} className={`absolute ${className}`}>
      <div className={`home-tile relative h-full w-full overflow-hidden rounded-[4px] ${TILE_ORDER[order] ?? ""}`}>
        {children}
      </div>
    </motion.div>
  );
}

/** Static classes (Tailwind needs them whole) for the entrance stagger. */
const TILE_ORDER = ["[--tile:0]", "[--tile:1]", "[--tile:2]", "[--tile:3]", "[--tile:4]", "[--tile:5]", "[--tile:6]"];
