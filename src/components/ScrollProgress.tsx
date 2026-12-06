"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** A thin forest-green bar across the top that fills as you scroll down the page. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return <motion.div aria-hidden="true" className="home-progress" style={{ scaleX }} />;
}
