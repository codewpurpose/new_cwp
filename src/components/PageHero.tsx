import type { ReactNode } from "react";
import Image from "next/image";
import { DecodeLabel } from "@/components/Fx";
import { CodeGutter, TerminalPrompt } from "@/components/home/CodeBits";
import Masonry from "@/components/reactbits/Masonry";
import { FloatTile } from "@/components/home/FloatTile";
import { Render, type RenderName } from "@/components/home/Render";

/** At display sizes "CODEWITHPURPOSE" is wider than a phone, so let it hyphenate between its two words. */
const softBreak = (text: string): string => text.replaceAll("CodeWithPurpose", "CodeWith\u00ADPurpose");

const HERO_TITLE_CLASS = "home-title text-[clamp(2rem,9vw,2.6rem)] sm:text-[3.4rem] lg:text-[4.25rem] xl:text-[4.75rem]";

/**
 * A plain-string title becomes the events-style headline: the last word turns
 * italic green, and the title rises out of a mask (.home-rise, CSS only).
 */
export function HeroTitle({
  title,
  accent,
  className = HERO_TITLE_CLASS,
}: {
  title: ReactNode;
  /** The words to set in green italics. Defaults to the last word. */
  accent?: string;
  className?: string;
}) {
  if (typeof title !== "string") return <h1 className={className}>{title}</h1>;
  const at = accent ? title.indexOf(accent) : -1;
  const lastSpace = title.trimEnd().lastIndexOf(" ");
  const [before, em, after] =
    accent && at >= 0
      ? [title.slice(0, at), accent, title.slice(at + accent.length)]
      : [title.slice(0, lastSpace + 1), title.slice(lastSpace + 1), ""];
  return (
    <h1 className={className} aria-label={title}>
      <span className="home-rise [--line:0]" aria-hidden="true">
        <span>
          {softBreak(before)}
          <em>{softBreak(em)}</em>
          {softBreak(after)}
        </span>
      </span>
    </h1>
  );
}

/** The page title at hero scale: centred, up to 7rem. */
const PAGE_TITLE_CLASS = "home-title home-caret relative z-10 mx-auto max-w-[15ch] text-center text-[clamp(1.95rem,4.8vw,5.5rem)] leading-[0.92] [overflow-wrap:anywhere]";
const DEFAULT_RENDERS: readonly [RenderName, RenderName] = ["hello", "logo"];

/**
 * Top of every inner page, as on the events site: a huge centred title with two pictures
 * drifting beside it on wide screens, then the intro, buttons and a few facts. A page photo,
 * when given, takes the left tile and shows as a card under the intro on smaller screens.
 */
export function PageHero({
  title,
  accent,
  label,
  description,
  children,
  image,
  imageAlt,
  renders = DEFAULT_RENDERS,
  meta,
}: {
  title: ReactNode;
  /** The words in the title to set in green italics. Defaults to the last word. */
  accent?: string;
  /** A small mono label above the title: "About us". */
  label?: string;
  description?: string;
  children?: ReactNode;
  image?: string;
  imageAlt?: string;
  /** The 3D stills beside the title: [left, right]. A page photo replaces the left one. */
  renders?: readonly [RenderName, RenderName];
  /** Short facts shown as chips under the buttons. */
  meta?: readonly string[];
}) {
  const [left, right] = renders;
  return (
    <section className="relative overflow-hidden pt-10 pb-12 md:pt-16 md:pb-16">
      <FloatTile speed={-70} order={0} className="left-[3%] top-14 hidden w-[15%] aspect-[4/5] lg:block xl:left-[7%]">
        {image ? (
          <Image src={image} alt="" fill sizes="15vw" priority className="object-cover" />
        ) : (
          <Render name={left} sizes="15vw" isPriority />
        )}
      </FloatTile>
      <FloatTile speed={50} order={1} className="right-[4%] top-40 hidden w-[11%] aspect-square lg:block xl:right-[9%]">
        <Render name={right} sizes="11vw" />
      </FloatTile>
      <CodeGutter />
      <TerminalPrompt command="learn --free" className="absolute bottom-8 right-[6%] hidden lg:inline-flex xl:right-[10%]" />

      <div className="relative mx-auto flex w-full max-w-[85rem] flex-col items-center px-5 text-center md:px-10 lg:px-[19%] xl:px-[22%]">
        {label && (
          <p className="home-label mb-5 justify-center">
            <DecodeLabel text={label} />
          </p>
        )}
        <HeroTitle title={title} accent={accent} className={PAGE_TITLE_CLASS} />
        {description && (
          <p className="home-serif mt-6 max-w-2xl text-[clamp(1.1rem,1.8vw,1.35rem)] leading-[1.45] text-[var(--home-ink-soft)]">
            {description}
          </p>
        )}
        {children && <div className="mt-7 flex flex-wrap justify-center gap-2">{children}</div>}
        {meta && (
          <ul aria-label="At a glance" className="mt-5 flex flex-wrap justify-center gap-1.5">
            {meta.map((fact) => (
              <li key={fact} className="home-chip home-chip-soft">
                {fact}
              </li>
            ))}
          </ul>
        )}
        {image && (
          <div className="home-tile relative mt-9 aspect-[4/3] w-full max-w-md overflow-hidden rounded-[6px] lg:hidden">
            <Image src={image} alt={imageAlt ?? ""} fill sizes="(max-width: 767px) 92vw, 28rem" className="object-cover" />
          </div>
        )}
        <div aria-hidden="true" className="home-cue mt-10 hidden lg:block" />
      </div>
    </section>
  );
}

export function PageSection({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`py-12 md:py-20 ${className}`}>
      <div className="mx-auto w-full max-w-[85rem] px-5 md:px-10">{children}</div>
    </section>
  );
}

export function PhotoGrid({
  photos,
  columns = 4,
}: {
  photos: readonly { src: string; alt: string; width: number; height: number }[];
  columns?: 2 | 3 | 4;
}) {
  const colClass =
    columns === 2
      ? "columns-2"
      : columns === 3
        ? "columns-2 md:columns-3"
        : "columns-2 md:columns-3 lg:columns-4";

  // Intrinsic dimensions reserve each photo’s natural shape before it loads.
  return (
    <Masonry
      photos={photos}
      className={colClass}
    />
  );
}
