"use client";

import type { CSSProperties, ReactNode } from 'react'
import { useReducedMotion } from 'motion/react'
import DecryptedText from '@/components/bits/DecryptedText'
import Magnet from '@/components/bits/Magnet'
import RotatingText from '@/components/bits/RotatingText'
import ShinyText from '@/components/bits/ShinyText'
import SpotlightCard from '@/components/bits/SpotlightCard'
import StarBorder from '@/components/bits/StarBorder'

/*
 * React Bits effects, set up once in CWP colours and timings so every page uses them the same way.
 * Each effect keeps its text in the DOM for screen readers and settles to plain text under
 * reduced motion.
 */

/** Buttons lean toward the pointer a little before you reach them. */
export function Magnetic({ children, className }: { readonly children: ReactNode; readonly className?: string }) {
  return (
    <Magnet padding={60} magnetStrength={3} maxOffset={14} wrapperClassName={className}>
      {children}
    </Magnet>
  )
}

/** Small mono labels scramble through 0s and 1s, then settle, when they scroll into view. */
export function DecodeLabel({ text, className }: { readonly text: string; readonly className?: string }) {
  return (
    <DecryptedText
      text={text}
      animateOn="view"
      sequential
      speed={35}
      revealDirection="start"
      characters="01"
      parentClassName={className}
      encryptedClassName="text-[var(--home-forest)]"
    />
  )
}

/** A soft light sweeps across the text now and then. */
export function Shine({ text, className, dark = false }: { readonly text: string; readonly className?: string; readonly dark?: boolean }) {
  return (
    <ShinyText
      text={text}
      color={dark ? '#b2ddb5' : '#397554'}
      shineColor={dark ? '#fffbf5' : '#b2ddb5'}
      speed={2.6}
      delay={1.2}
      className={className}
    />
  )
}

/** A short word swaps for the next one every few seconds. */
export function Rotate({ words, className }: { readonly words: readonly string[]; readonly className?: string }) {
  // Under reduced motion it holds on the first word instead of cycling.
  const isReduced = useReducedMotion() ?? false
  return (
    <RotatingText
      texts={[...words]}
      auto={!isReduced}
      rotationInterval={2200}
      staggerDuration={0.02}
      staggerFrom="last"
      mainClassName={className}
      splitLevelClassName="overflow-hidden pb-[0.08em]"
      transition={{ type: 'spring', damping: 26, stiffness: 320 }}
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '-110%' }}
    />
  )
}

/** A card with a soft green light that follows the pointer. */
export function Spot({ children, className, style }: { readonly children: ReactNode; readonly className?: string; readonly style?: CSSProperties }) {
  return (
    <SpotlightCard theme="light" spotlightColor="rgba(57, 117, 84, 0.22)" spotlightSize={280} borderGlow={0.5} className={className} style={style}>
      {children}
    </SpotlightCard>
  )
}



/** A glowing star runs round the edge of the main call to action. */
export function StarButton({ href, children, className }: { readonly href: string; readonly children: ReactNode; readonly className?: string }) {
  return (
    <StarBorder
      as="a"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      theme="dark"
      color="#b2ddb5"
      trailColor="#397554"
      radius={999}
      thickness={1.5}
      duration={4}
      backgroundColor="#b2ddb5"
      textColor="#1e3c2c"
      borderColor="rgba(178, 221, 181, 0.5)"
      className={className}
    >
      {children}
    </StarBorder>
  )
}
