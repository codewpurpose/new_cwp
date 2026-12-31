"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { usePathname } from "next/navigation";
import { isToolPage } from "@/lib/site-motion";

/** Blog posts and lessons draw their own reading bar, so this one stays off there. */
const HAS_OWN_PROGRESS = /^\/blog\/[^/]+/;

/** A thin forest-green bar across the top that fills as you scroll down the page. */
export function ScrollProgress() {
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const isReduced = useReducedMotion();
  if (isToolPage(pathname) || HAS_OWN_PROGRESS.test(pathname)) return null;
  return <motion.div aria-hidden="true" className="home-progress" style={{ scaleX: isReduced ? scrollYProgress : smooth }} />;
}
