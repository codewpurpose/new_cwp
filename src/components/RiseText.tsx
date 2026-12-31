"use client";

// Kept apart from Fx: SplitText brings GSAP, which only pages that use this should load.
import SplitText from "@/components/bits/SplitText";

type HeadingTag = 'h2' | 'h3' | 'p'

/** Section headings rise in letter by letter. */
export function RiseText({
  text,
  className,
  tag = 'h2',
  id,
}: {
  readonly text: string
  readonly className?: string
  readonly tag?: HeadingTag
  readonly id?: string
}) {
  const Tag = tag
  return (
    <Tag id={id} className={className}>
      <SplitText text={text} tag="span" splitType="words, chars" delay={18} duration={0.9} textAlign="inherit" rootMargin="-40px" />
    </Tag>
  )
}

