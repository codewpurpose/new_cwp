import Link from "next/link";
import { Magnetic, Rotate } from "@/components/Fx";
import { CodeGutter } from "@/components/home/CodeBits";
import { FloatTile } from "@/components/home/FloatTile";
import { Render, type RenderName } from "@/components/home/Render";
import { ABOUT_HREF, COURSES_HREF } from "@/lib/links";
import { TRACK_ROUTES } from "@/lib/learn-routes";
import { STATS, formatStat } from "@/lib/stats";

/** Free tracks under /learn, named exactly as their own pages name them. */
const TRACK_NAMES = (["python", "html-css", "github", "ml", "computer-vision", "roblox", "vibecoding"] as const).map(
  (id) => TRACK_ROUTES[id].title,
);

interface CollageTile {
  readonly name: RenderName;
  /** Scroll drift in px: tiles at different depths drift at different speeds. */
  readonly speed: number;
  readonly className: string;
}

/** The new 3D stills, scattered over and around the headline. Phones keep three. */
const COLLAGE: readonly CollageTile[] = [
  { name: "desk", speed: -50, className: "right-[2%] top-[24%] hidden w-[15%] aspect-[4/3] sm:block lg:w-[11%]" },
  { name: "hello", speed: -90, className: "left-[4%] bottom-[2%] w-[26%] aspect-[4/5] sm:bottom-auto sm:left-[7%] sm:top-[55%] sm:w-[14%] lg:left-[12%] lg:w-[11%]" },
  { name: "enter", speed: -70, className: "right-[4%] bottom-[4%] w-[27%] aspect-[5/4] sm:bottom-auto sm:right-[6%] sm:top-[58%] sm:w-[16%] lg:right-[11%] lg:w-[12%]" },
  { name: "logo", speed: 50, className: "right-[13%] top-[4%] hidden w-[9%] aspect-square md:block lg:right-[21%] lg:w-[7%]" },
  { name: "braces", speed: 60, className: "left-[9%] top-[6%] hidden w-[10%] aspect-[4/3] md:block lg:left-[14%] lg:w-[8%]" },
  { name: "workshop", speed: -40, className: "left-[2%] bottom-[8%] hidden w-[8%] aspect-[4/5] lg:block" },
];

/** Headline lines, each rising out of its own mask (.home-rise). */
const HEADLINE = [
  { text: "Learn", delay: "[--line:0]" },
  { text: "to code", delay: "[--line:1]" },
] as const;

const SIZES = "(min-width: 1024px) 16vw, 30vw";

/** The front door: a huge centred title with 3D stills collaged around it, then the essentials. */
export function HomeHero({ lessonCount }: { readonly lessonCount: number }) {
  const facts = [`${lessonCount} free lessons`, `${formatStat(STATS.students)} students`, `${formatStat(STATS.countries)} countries`, "Taught by students"];
  return (
    <section aria-labelledby="home-title" className="pb-4">
      <div className="relative mx-auto flex min-h-[23rem] max-w-[96rem] items-start justify-center overflow-hidden px-3 pt-10 sm:min-h-[32rem] sm:items-center sm:pt-0 lg:min-h-[42rem]">
        <h1 id="home-title" aria-label="Learn to code for free" className="home-title home-caret relative text-center text-[clamp(3.6rem,13vw,12.5rem)] leading-[0.86]">
          {HEADLINE.map((line) => (
            <span key={line.text} aria-hidden="true" className={`home-rise ${line.delay}`}>
              <span>{line.text}</span>
            </span>
          ))}
          <span aria-hidden="true" className="home-rise [--line:2]">
            <span>
              <em>for free</em>
            </span>
          </span>
        </h1>
        <CodeGutter />
        {COLLAGE.map((tile, index) => (
          <FloatTile key={tile.name} speed={tile.speed} order={index} className={tile.className}>
            <Render name={tile.name} sizes={SIZES} isPriority={tile.name === "desk"} />
          </FloatTile>
        ))}
      </div>

      <div className="mx-auto flex w-full max-w-[85rem] flex-col items-center px-5 text-center md:px-10">
        <p className="home-serif mt-2 flex flex-wrap items-baseline justify-center gap-x-2 text-[clamp(1.35rem,2.4vw,1.9rem)]">
          Free lessons in
          <Rotate words={TRACK_NAMES} className="home-rotate-chip" />
        </p>
        <p className="mt-4 max-w-2xl text-[clamp(1.05rem,1.5vw,1.2rem)] leading-[1.55] text-[var(--home-ink-soft)]">
          CodeWithPurpose is a student-run nonprofit. Start with Python, build a website, or learn to make
          things with AI, at your own pace.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-2">
          <Magnetic>
            <Link href={COURSES_HREF} className="home-btn home-btn-fill">
              Explore courses <span aria-hidden="true">→</span>
            </Link>
          </Magnetic>
          <Link href={ABOUT_HREF} className="home-btn home-btn-outline">
            Our story
          </Link>
        </div>
        <ul aria-label="At a glance" className="mt-5 flex flex-wrap justify-center gap-1.5">
          {facts.map((fact) => (
            <li key={fact} className="home-chip home-chip-soft">
              {fact}
            </li>
          ))}
        </ul>
        <div aria-hidden="true" className="home-cue mt-10 hidden sm:block" />
      </div>
    </section>
  );
}
