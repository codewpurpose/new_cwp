import type { ReactNode } from "react";
import { HeroTitle } from "@/components/PageHero";
import { Render, type RenderName } from "@/components/home/Render";
import { HERO_LEFT_TITLE, HeroActions, HeroLabel, HeroLead } from "@/components/heroes/HeroBits";

/** Heroes built around the moving 3D clips: a big globe panel, a film strip, clips inside a headline. */

/** Chapters: a large globe panel on the left and the title set against it on the right. */
export function GlobeHero({
  title,
  accent,
  label,
  description,
  renders,
  children,
}: {
  readonly title: string;
  readonly accent: string;
  readonly label: string;
  readonly description: string;
  readonly renders: readonly [RenderName, RenderName];
  readonly children?: ReactNode;
}) {
  const [main, corner] = renders;
  return (
    <section className="overflow-hidden px-5 pt-8 pb-12 md:px-10 md:pt-12 md:pb-20">
      <div className="mx-auto grid w-full max-w-[85rem] items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div aria-hidden="true" className="hero-orbit home-tile relative aspect-square w-full max-w-[38rem] justify-self-center">
          <div className="absolute inset-[6%] overflow-hidden rounded-full">
            <Render name={main} sizes="(max-width: 1023px) 86vw, 40vw" isPriority />
          </div>
          <div className="hero-inset absolute bottom-[4%] right-[2%] aspect-square w-[30%] overflow-hidden">
            <Render name={corner} sizes="12rem" />
          </div>
        </div>
        <div className="lg:text-right">
          <HeroLabel text={label} className="lg:justify-end" />
          <HeroTitle title={title} accent={accent} className={`${HERO_LEFT_TITLE} lg:ml-auto max-w-[12ch]`} />
          <HeroLead className="lg:ml-auto">{description}</HeroLead>
          <HeroActions className="lg:justify-end">{children}</HeroActions>
        </div>
      </div>
    </section>
  );
}

/** Media: the title and intro side by side, then a film strip of clips running across the page. */
export function ReelHero({
  title,
  accent,
  label,
  description,
  reel,
  children,
}: {
  readonly title: string;
  readonly accent: string;
  readonly label: string;
  readonly description: string;
  readonly reel: readonly RenderName[];
  readonly children?: ReactNode;
}) {
  // Two copies so the strip can loop: the track moves by exactly one copy's width.
  const frames = [...reel, ...reel];
  return (
    <section className="pt-8 pb-12 md:pt-14 md:pb-16">
      <div className="mx-auto grid w-full max-w-[85rem] gap-6 px-5 md:px-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <div>
          <HeroLabel text={label} />
          <HeroTitle title={title} accent={accent} className={`${HERO_LEFT_TITLE} max-w-[12ch]`} />
        </div>
        <div className="lg:pb-3">
          <HeroLead className="mt-0">{description}</HeroLead>
          <HeroActions>{children}</HeroActions>
        </div>
      </div>
      <div aria-hidden="true" className="hero-reel mt-10 md:mt-14">
        <div className="hero-reel-track">
          {frames.map((name, index) => (
            <span key={`${name}-${index}`} className="hero-reel-frame">
              <Render name={name} sizes="(max-width: 767px) 60vw, 22rem" isPriority={index < 3} />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Projects: a headline with small moving clips set between its words, and the intro under a rule. */
export function InlineHero({
  title,
  label,
  description,
  headline,
  children,
}: {
  /** The plain title, read out by screen readers. */
  readonly title: string;
  readonly label: string;
  readonly description: string;
  /** The same title with HeroPill clips and an <em> accent laid in. */
  readonly headline: ReactNode;
  readonly children?: ReactNode;
}) {
  return (
    <section className="px-5 pt-10 pb-12 md:px-10 md:pt-16 md:pb-20">
      <div className="mx-auto w-full max-w-[85rem]">
        <HeroLabel text={label} />
        <h1 aria-label={title} className={`${HERO_LEFT_TITLE} hero-inline-title max-w-[18ch]`}>
          <span aria-hidden="true">{headline}</span>
        </h1>
        <div className="mt-10 grid gap-6 border-t border-[var(--home-hairline-strong)] pt-6 md:grid-cols-[12rem_1fr]">
          <p aria-hidden="true" className="hero-md-mark">{"// what this is"}</p>
          <div>
            <HeroLead className="mt-0">{description}</HeroLead>
            <HeroActions>{children}</HeroActions>
          </div>
        </div>
      </div>
    </section>
  );
}
