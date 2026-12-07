import Link from "next/link";
import { Magnetic } from "@/components/Fx";
import { Render } from "@/components/home/Render";
import { PythonDemo } from "@/components/home/PythonDemo";
import { KodaPeek } from "@/components/koda/KodaPeek";
import { COURSES_HREF, LEARN_PYTHON_HREF } from "@/lib/links";
import { STATS, formatStat } from "@/lib/stats";

/** Headline lines, each rising out of its own mask (.home-rise). */
const HEADLINE = [
  { text: "Learn to code", delay: "[--line:0]", isAccent: false },
  { text: "for free", delay: "[--line:1]", isAccent: true },
] as const;

/**
 * The front door, built around something to do: a three-line Python program
 * whose first line visitors can change and run. On phones the program comes
 * straight after the headline; on wide screens it sits beside the text.
 */
export function HomeHero({ lessonCount }: { readonly lessonCount: number }) {
  const facts = [`${lessonCount} free lessons`, `${formatStat(STATS.students)} students`, `${formatStat(STATS.countries)} countries`, "Taught by students"];
  return (
    <section aria-labelledby="home-title" className="relative overflow-hidden px-5 pt-6 pb-12 md:px-10 md:pt-12 md:pb-20">
      <div className="mx-auto grid w-full max-w-[85rem] grid-cols-[minmax(0,1fr)] items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] lg:gap-16">
        <div className="min-w-0">
          <p className="home-label mb-4">try it now · no sign-up</p>
          <h1 id="home-title" aria-label="Learn to code for free" className="home-title home-caret text-[clamp(2.9rem,12vw,6.75rem)] leading-[0.88]">
            {HEADLINE.map((line) => (
              <span key={line.text} aria-hidden="true" className={`home-rise ${line.delay}`}>
                <span>{line.isAccent ? <em>{line.text}</em> : line.text}</span>
              </span>
            ))}
          </h1>
          <p className="mt-5 max-w-xl text-[clamp(1.05rem,1.5vw,1.2rem)] leading-[1.55] text-[var(--home-ink-soft)]">
            CodeWithPurpose is a student-run nonprofit. Change the first line of this Python program and run it.
            That&apos;s your first bit of code.
          </p>
          <div className="mt-7 hidden flex-wrap gap-2 lg:flex">
            <HeroLinks />
          </div>
          <Facts facts={facts} className="mt-5 hidden lg:flex" />
        </div>

        <div className="relative mt-16 lg:mt-24">
          {/* Koda peeks over the top of the program, tucked behind it. */}
          <KodaPeek clip="wave" isEager isRising={false} drift={24} className="right-1 lg:right-4 lg:[--koda-tuck:4.25rem] lg:[--koda-w:11rem]">
            <p className="koda-peek-bubble">Hi, I&apos;m Koda! Change line 1, then press Run.</p>
          </KodaPeek>
          <div aria-hidden="true" className="home-tile absolute -bottom-10 -left-8 hidden aspect-[4/5] w-24 overflow-hidden rounded-[10px] lg:block [--tile:3]">
            <Render name="hello" sizes="6rem" />
          </div>
          <div className="relative z-[1]">
            <PythonDemo />
          </div>
        </div>

        <div className="lg:hidden">
          <div className="flex flex-wrap gap-2">
            <HeroLinks />
          </div>
          <Facts facts={facts} className="mt-5 flex" />
        </div>
      </div>
    </section>
  );
}

function HeroLinks() {
  return (
    <>
      <Magnetic>
        <Link href={LEARN_PYTHON_HREF} className="home-btn home-btn-fill">
          Keep going: free Python lessons <span aria-hidden="true">→</span>
        </Link>
      </Magnetic>
      <Link href={COURSES_HREF} className="home-btn home-btn-outline">
        All courses
      </Link>
    </>
  );
}

function Facts({ facts, className }: { readonly facts: readonly string[]; readonly className: string }) {
  return (
    <ul aria-label="At a glance" className={`flex-wrap gap-1.5 ${className}`}>
      {facts.map((fact) => (
        <li key={fact} className="home-chip home-chip-soft">
          {fact}
        </li>
      ))}
    </ul>
  );
}
