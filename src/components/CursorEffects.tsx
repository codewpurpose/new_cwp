"use client";

import type { ReactNode } from "react";
import { useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import ClickSpark from "@/components/bits/ClickSpark";
import TargetCursor from "@/components/bits/TargetCursor";
import { isToolPage } from "@/lib/site-motion";

/** Everything the custom cursor locks onto: links, buttons, toggles, and anything marked by hand. */
const CURSOR_TARGETS = 'a, button, summary, [role="button"], .cursor-target';

/**
 * The site cursor from CWP Events: four corner brackets (a nod to the < > mark) that spin while
 * you move and snap around whatever you point at, plus small green sparks on every click. The
 * cursor only appears with a mouse or trackpad. Both stay off the lesson and playground pages,
 * where students need the normal cursor in code, and under reduced motion.
 */
export function CursorEffects({ children }: { readonly children: ReactNode }) {
  const pathname = usePathname();
  const isReduced = useReducedMotion() ?? false;
  const isOff = isToolPage(pathname) || isReduced;
  return (
    <ClickSpark
      sparkColor={["#397554", "#b2ddb5", "#2a7e3b"]}
      sparkSize={11}
      sparkRadius={26}
      sparkCount={9}
      duration={480}
      shape="line"
      disabled={isOff}
      className="!h-auto"
    >
      {children}
      {!isOff && (
        <TargetCursor
          targetSelector={CURSOR_TARGETS}
          cursorColor="#15120c"
          cursorColorOnTarget="#397554"
          blendMode="normal"
          size={30}
          cornerSize={10}
          thickness={2}
          dotSize={5}
          spinDuration={3}
          padding={7}
        />
      )}
    </ClickSpark>
  );
}
