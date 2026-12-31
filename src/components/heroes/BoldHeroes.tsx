import type { ReactNode } from "react";
import Image from "next/image";
import { HeroTitle } from "@/components/PageHero";
import { Render, type RenderName } from "@/components/home/Render";
import { HERO_LEFT_TITLE, HeroActions, HeroLabel, HeroLead } from "@/components/heroes/HeroBits";

/** Louder heroes: a night band, a giant number, a stacked title with a list of ways in. */

/** Hackathon: a full-width night band with the clip framed as an admission ticket. */
export function TicketHero({
  title,
  accent,
  label,
  description,
  image,
  imageAlt,
  render,
  children,
}: {
  readonly title: string;
  readonly accent: string;
  readonly label: string;
  readonly description: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly render: RenderName;
  readonly children?: ReactNode;
}) {
  return (
    <section className="home-dark hero-night relative overflow-hidden px-5 pt-12 pb-16 md:px-10 md:pt-20 md:pb-24">
      <div className="relative mx-auto grid w-full max-w-[85rem] items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <HeroLabel text={label} />
          <HeroTitle title={title} accent={accent} className={`${HERO_LEFT_TITLE} max-w-[11ch]`} />
          <HeroLead>{description}</HeroLead>
          <HeroActions>{children}</HeroActions>
        </div>
        <div className="hero-ticket home-tile relative mx-auto w-full max-w-[30rem] [--tile:1]">
          <div aria-hidden="true" className="relative aspect-[4/3] overflow-hidden rounded-t-[14px]">
            <Render name={render} sizes="(max-width: 1023px) 92vw, 30rem" isPriority />
          </div>
          <div className="hero-ticket-stub">
            <div className="relative aspect-square w-20 shrink-0 overflow-hidden rounded-[8px] sm:w-24">
              <Image src={image} alt={imageAlt} fill sizes="6rem" className="object-cover" />
            </div>
            <p aria-hidden="true" className="hero-ticket-text">
              <span>admit one</span>
              <b>first hackathon</b>
              <span>3 days · online · free</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Impact: one giant figure leads, with the title, photo and button beside it. */
export function FigureHero({
  title,
  accent,
  label,
  figure,
  description,
  image,
  imageAlt,
  render,
  children,
}: {
  readonly title: string;
  readonly accent: string;
  readonly label: string;
  /** A number already in the title, shown huge. */
  readonly figure: string;
  readonly description: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly render: RenderName;
  readonly children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden px-5 pt-8 pb-10 md:px-10 md:pt-12 md:pb-14">
      <div className="mx-auto grid w-full max-w-[85rem] items-end gap-6 lg:grid-cols-[auto_1fr] lg:gap-14">
        <p aria-hidden="true" className="home-title hero-figure">
          {figure}
        </p>
        <div className="pb-2">
          <HeroLabel text={label} />
          <HeroTitle title={title} accent={accent} className="home-title text-[clamp(1.9rem,3.6vw,3.25rem)] leading-[0.98]" />
          <HeroLead>{description}</HeroLead>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            {children}
            <span className="hero-figure-photo home-tile relative aspect-square w-20 overflow-hidden rounded-full">
              <Image src={image} alt={imageAlt} fill priority sizes="5rem" className="object-cover" />
            </span>
            <span aria-hidden="true" className="relative aspect-square w-20 overflow-hidden rounded-[10px]">
              <Render name={render} sizes="5rem" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Static classes (Tailwind needs them whole) so stacked lines rise one after another. */
const LINE_ORDER = ["[--line:0]", "[--line:1]", "[--line:2]", "[--line:3]", "[--line:4]"];

/** Join: a stacked, oversized title on the left and the ways in as numbered rows on the right. */
export function StackHero({
  lines,
  title,
  label,
  description,
  ways,
  image,
  imageAlt,
  render,
}: {
  /** The title split into the lines it is stacked on; the last line is the accent. */
  readonly lines: readonly string[];
  readonly title: string;
  readonly label: string;
  readonly description: string;
  readonly ways: readonly { readonly href: string; readonly label: string }[];
  readonly image: string;
  readonly imageAlt: string;
  readonly render: RenderName;
}) {
  return (
    <section className="px-5 pt-8 pb-12 md:px-10 md:pt-14 md:pb-16">
      <div className="mx-auto grid w-full max-w-[85rem] gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-end">
        <div>
          <HeroLabel text={label} />
          <h1 aria-label={title} className="home-title hero-stack">
            {lines.map((line, index) => (
              <span key={line} aria-hidden="true" className={`home-rise ${LINE_ORDER[index] ?? ""}`}>
                <span>{index === lines.length - 1 ? <em>{line}</em> : line}</span>
              </span>
            ))}
          </h1>
          <HeroLead>{description}</HeroLead>
        </div>
        <nav aria-label="Ways to help" className="hero-ways">
          <p className="hero-md-mark mb-3">{"// ways to help"}</p>
          <ol>
            {ways.map((way, index) => (
              <li key={way.href}>
                <a href={way.href}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  {way.label}
                  <i aria-hidden="true">→</i>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
      <div className="relative mx-auto mt-12 w-full max-w-[85rem]">
        <div className="home-tile relative aspect-[16/7] overflow-hidden rounded-[10px] [--tile:1]">
          <Image src={image} alt={imageAlt} fill priority sizes="(max-width: 1360px) 92vw, 85rem" className="object-cover" />
        </div>
        <div aria-hidden="true" className="hero-inset absolute -bottom-8 right-6 aspect-square w-28 overflow-hidden sm:w-40">
          <Render name={render} sizes="10rem" />
        </div>
      </div>
    </section>
  );
}
