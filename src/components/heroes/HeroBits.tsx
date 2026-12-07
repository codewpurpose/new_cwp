import type { ReactNode } from "react";
import { DecodeLabel } from "@/components/Fx";
import { Render, type RenderName } from "@/components/home/Render";

/** Left-aligned display title used by most of the page heroes. */
export const HERO_LEFT_TITLE =
  "home-title home-caret relative text-[clamp(2.1rem,6vw,5.5rem)] leading-[0.92] [overflow-wrap:anywhere]";

/** The small mono label above a hero title. */
export function HeroLabel({ text, className = "" }: { readonly text: string; readonly className?: string }) {
  return (
    <p className={`home-label mb-5 ${className}`}>
      <DecodeLabel text={text} />
    </p>
  );
}

/** The intro paragraph under a hero title. */
export function HeroLead({ children, className = "" }: { readonly children: ReactNode; readonly className?: string }) {
  return (
    <p className={`home-serif mt-6 max-w-2xl text-[clamp(1.1rem,1.8vw,1.35rem)] leading-[1.45] text-[var(--home-ink-soft)] ${className}`}>
      {children}
    </p>
  );
}

/** The row of buttons in a hero. */
export function HeroActions({ children, className = "" }: { readonly children?: ReactNode; readonly className?: string }) {
  if (!children) return null;
  return <div className={`mt-7 flex flex-wrap gap-2 ${className}`}>{children}</div>;
}

/** A small rounded clip that sits inside a line of a headline, between words. */
export function HeroPill({ name }: { readonly name: RenderName }) {
  return (
    <span aria-hidden="true" className="hero-pill">
      <Render name={name} sizes="9rem" />
    </span>
  );
}
