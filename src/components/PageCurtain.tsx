"use client";

import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { isToolPage } from "@/lib/site-motion";

const CURTAIN_PANELS = ["bg-[#397554]", "bg-[#2a5038]", "bg-[#1e3c2c]"] as const;
const EASE_OUT = [0.19, 1, 0.22, 1] as const;

/**
 * After a page change, three green panels sweep up off the screen in turn while the new page
 * shows through, as on the CWP Events site. Never on the first page load, so the server HTML
 * holds no full-screen panels and the page is readable without JavaScript. Lesson and
 * playground pages skip it: students move between chapters often and want the next one
 * straight away. Decorative; the root MotionConfig turns the movement off under reduced motion.
 */
export function PageCurtain() {
  const pathname = usePathname();
  const [firstPath] = useState(pathname);
  const [hasNavigated, setHasNavigated] = useState(false);
  // Derived from the route during render, the documented way to react to a changed prop.
  if (!hasNavigated && pathname !== firstPath) setHasNavigated(true);
  if (!hasNavigated || isToolPage(pathname)) return null;
  return (
    <div key={pathname} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[65]">
      {CURTAIN_PANELS.map((panel, index) => (
        <motion.div
          key={panel}
          className={`absolute inset-0 origin-top ${panel}`}
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ duration: 0.75, ease: EASE_OUT, delay: 0.08 * (CURTAIN_PANELS.length - 1 - index) }}
        />
      ))}
    </div>
  );
}
