import type { ReactNode } from "react";
import Image from "next/image";
import { HeroTitle } from "@/components/PageHero";
import { Render, type RenderName } from "@/components/home/Render";
import { HERO_LEFT_TITLE, HeroActions, HeroLabel, HeroLead } from "@/components/heroes/HeroBits";
import { ReadmeTabs, type ReadmeTab } from "@/components/heroes/ReadmeTabs";

/** Heroes styled after documents and windows: a README, an email, a docs page, a file explorer. */

const README_LINES = 14;

/** About: the page opens as a README in an editor, with the team photo beside it. */
export function ReadmeHero({
  title,
  accent,
  description,
  image,
  imageAlt,
  render,
  files = [],
  children,
}: {
  readonly title: string;
  readonly accent: string;
  readonly description: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly render: RenderName;
  /** More files to open beside README.md, as clickable tabs. */
  readonly files?: readonly ReadmeTab[];
  readonly children?: ReactNode;
}) {
  return (
    <section className="px-5 pt-8 pb-12 md:px-10 md:pt-14 md:pb-20">
      <div className="mx-auto grid w-full max-w-[85rem] gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="hero-window home-tile">
          <ReadmeTabs
            panelClassName="px-4 py-7 sm:px-6 md:px-10 md:py-12"
            gutter={
              <ol aria-hidden="true" className="hero-window-lines">
                {Array.from({ length: README_LINES }, (_, index) => (
                  <li key={index}>{index + 1}</li>
                ))}
              </ol>
            }
            tabs={[
              {
                label: "README.md",
                panel: (
                  <>
                    <p aria-hidden="true" className="hero-md-mark mb-4"># about-us</p>
                    <HeroTitle title={title} accent={accent} className={`${HERO_LEFT_TITLE} max-w-[14ch]`} />
                    <HeroLead>{description}</HeroLead>
                    <HeroActions>{children}</HeroActions>
                  </>
                ),
              },
              ...files,
            ]}
          />
        </div>
        <figure className="home-tile relative min-h-[18rem] overflow-hidden rounded-[10px] [--tile:1]">
          <Image src={image} alt={imageAlt} fill priority sizes="(max-width: 1023px) 92vw, 36vw" className="object-cover" />
          <div aria-hidden="true" className="hero-inset absolute bottom-4 left-4 aspect-square w-[34%] max-w-[10rem]">
            <Render name={render} sizes="10rem" />
          </div>
          <figcaption aria-hidden="true" className="hero-file-chip absolute right-4 top-4">
            volunteers.jpg
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/** Contact: a new-message window addressed to the team, with a 3D stamp in the corner. */
export function MailHero({
  title,
  accent,
  description,
  label,
  stamp,
}: {
  readonly title: string;
  readonly accent: string;
  readonly description: string;
  readonly label: string;
  readonly stamp: RenderName;
}) {
  return (
    <section className="px-5 pt-10 pb-6 md:px-10 md:pt-16 md:pb-10">
      <div className="hero-mail home-tile relative mx-auto w-full max-w-5xl">
        <div aria-hidden="true" className="hero-mail-bar">
          <span className="hero-dots">
            <i />
            <i />
            <i />
          </span>
          new message
        </div>
        <dl aria-hidden="true" className="hero-mail-fields">
          <div>
            <dt>to</dt>
            <dd>the student team</dd>
          </div>
          <div>
            <dt>subject</dt>
            <dd>{label.toLowerCase()}</dd>
          </div>
        </dl>
        <div className="px-5 pt-8 pb-10 sm:px-8 md:px-12 md:pt-12 md:pb-14">
          <HeroTitle title={title} accent={accent} className={`${HERO_LEFT_TITLE} max-w-[11ch] pr-20 sm:pr-0`} />
          <HeroLead>{description}</HeroLead>
        </div>
        <div aria-hidden="true" className="hero-stamp absolute right-4 top-24 w-20 sm:right-8 sm:top-20 sm:w-32 md:w-40">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Render name={stamp} sizes="10rem" isPriority />
          </div>
        </div>
      </div>
    </section>
  );
}

/** AI resources: a docs page header with a breadcrumb and an "on this page" panel. */
export function DocsHero({
  title,
  accent,
  description,
  crumbs,
  contents,
  renders,
  children,
}: {
  readonly title: string;
  readonly accent: string;
  readonly description: string;
  readonly crumbs: readonly string[];
  readonly contents: readonly { readonly href: string; readonly label: string }[];
  readonly renders: readonly [RenderName, RenderName];
  readonly children?: ReactNode;
}) {
  return (
    <section className="px-5 pt-8 pb-12 md:px-10 md:pt-12 md:pb-16">
      <div className="mx-auto grid w-full max-w-[85rem] gap-10 lg:grid-cols-[1fr_20rem] lg:gap-16">
        <div>
          <p aria-hidden="true" className="hero-crumbs mb-8">
            {crumbs.map((crumb, index) => (
              <span key={crumb}>
                {index > 0 && <i>/</i>}
                {crumb}
              </span>
            ))}
          </p>
          <HeroTitle title={title} accent={accent} className={`${HERO_LEFT_TITLE} max-w-[13ch]`} />
          <HeroLead>{description}</HeroLead>
          <HeroActions>{children}</HeroActions>
        </div>
        <nav aria-label="On this page" className="hero-toc home-tile self-start [--tile:1]">
          <div aria-hidden="true" className="grid grid-cols-2 gap-1.5 p-1.5">
            {renders.map((name) => (
              <span key={name} className="relative aspect-square overflow-hidden rounded-[6px]">
                <Render name={name} sizes="10rem" />
              </span>
            ))}
          </div>
          <p className="hero-toc-title">on this page</p>
          <ol>
            {contents.map((item, index) => (
              <li key={item.href}>
                <a href={item.href}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}

/** Courses: a slim explorer bar, so the catalogue starts almost at once. */
export function ExplorerHero({
  title,
  accent,
  label,
  description,
  meta,
  renders,
  children,
}: {
  readonly title: string;
  readonly accent: string;
  readonly label: string;
  readonly description: string;
  readonly meta: readonly string[];
  readonly renders: readonly [RenderName, RenderName];
  readonly children?: ReactNode;
}) {
  return (
    <section className="px-5 pt-8 pb-4 md:px-10 md:pt-12">
      <div className="hero-explorer home-tile mx-auto w-full max-w-[85rem]">
        <div aria-hidden="true" className="hero-explorer-path">
          <span className="hero-dots">
            <i />
            <i />
            <i />
          </span>
          ~/codewithpurpose/<b>courses</b>
        </div>
        <div className="grid gap-8 p-5 sm:p-8 md:p-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="min-w-0">
            <HeroLabel text={label} />
            <HeroTitle title={title} accent={accent} className={`${HERO_LEFT_TITLE} max-w-[16ch]`} />
            <HeroLead>{description}</HeroLead>
            <HeroActions>{children}</HeroActions>
          </div>
          <div className="flex gap-3">
            {renders.map((name, index) => (
              <span
                key={name}
                aria-hidden="true"
                className={`relative aspect-square w-28 overflow-hidden rounded-[8px] sm:w-36 ${index ? "translate-y-6" : ""}`}
              >
                <Render name={name} sizes="9rem" isPriority />
              </span>
            ))}
          </div>
        </div>
        <ul aria-label="At a glance" className="hero-explorer-files">
          {meta.map((fact) => (
            <li key={fact}>
              <span aria-hidden="true">▸</span>
              {fact}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
