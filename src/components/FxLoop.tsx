"use client";

import CircularText from "@/components/bits/CircularText";
import ScrollVelocity from "@/components/bits/ScrollVelocity";

/* Looping decorative effects, kept apart from Fx because the footer (on every page) uses them. */

/** Rows of big words that slide sideways and speed up with the scroll. Decorative; give the words to screen readers separately. */
export function Marquee({ rows, className }: { readonly rows: readonly string[]; readonly className?: string }) {
  return (
    <div aria-hidden="true">
      <ScrollVelocity texts={[...rows]} velocity={40} numCopies={6} skewWithVelocity={6} fadeEdges className={className} />
    </div>
  );
}

/** A slowly spinning ring of words, like a sticker. Decorative. */
export function Badge({
  text,
  size = 120,
  className,
  color = "#15120c",
}: {
  readonly text: string;
  readonly size?: number;
  readonly className?: string;
  readonly color?: string;
}) {
  return (
    <div aria-hidden="true" className={className}>
      <CircularText text={text} size={size} fontSize={size / 10} fontWeight={600} spinDuration={22} onHover="speedUp" color={color} />
    </div>
  );
}
