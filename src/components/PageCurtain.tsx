"use client";

import { motion } from "motion/react";
import { usePathname } from "next/navigation";

const CURTAIN_COLORS = ["#397554", "#2a5038", "#1e3c2c"] as const;
const EASE_OUT = [0.19, 1, 0.22, 1] as const;

/**
 * On every page, three green panels sweep up off the screen in turn while the page shows
 * through, as on the CWP Events site. Lesson and playground pages skip it: students move
 * between chapters often and want the next one straight away. Decorative; the root
 * MotionConfig turns the movement off under reduced motion.
 */
export function PageCurtain() {
  const pathname = usePathname();
  if (/^\/(learn|playground)(\/|$)/.test(pathname)) return null;
  return (
    <div key={pathname} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[65]">
      {CURTAIN_COLORS.map((color, index) => (
        <motion.div
          key={color}
          className="absolute inset-0 origin-top"
          style={{ background: color }}
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ duration: 0.75, ease: EASE_OUT, delay: 0.08 * (CURTAIN_COLORS.length - 1 - index) }}
        />
      ))}
    </div>
  );
}
