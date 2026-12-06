import type { ReactNode } from "react";
import { ABOUT_HREF } from "@/lib/links";
import { COURSES_HREF } from "@/lib/links";
import { chapterHref, getChapters } from "@/lib/learn-nav";
import { TRACK_ROUTES } from "@/lib/learn-routes";
import { KodaGreeting } from "@/components/KodaGreeting";
import CountUp from "@/components/reactbits/CountUp";
import { DecodeLabel, Magnetic, Rotate } from "@/components/Fx";
import { IMPACT_STATS } from "@/lib/stats";


/* The first Python chapter is written for complete beginners and is always
   unlocked (LessonGate), so it is the shortest path from here to learning. */
const FIRST_PYTHON_CHAPTER = getChapters("python")[0];
const FIRST_LESSON_HREF = FIRST_PYTHON_CHAPTER
  ? chapterHref("python", FIRST_PYTHON_CHAPTER.slug)
  : TRACK_ROUTES.python.href;

/** Free tracks under /learn, named exactly as their own pages name them. */
const TRACK_NAMES = (["python", "html-css", "github", "ml", "computer-vision", "roblox", "vibecoding"] as const).map(
  (id) => TRACK_ROUTES[id].title,
);

/** The trailing space keeps the two block lines as separate words for screen readers and copy. */
const HEADLINE_LINES: readonly ReactNode[] = ["Learn to code ", <em key="em">for free</em>];
/** Static classes (Tailwind needs them whole) that stagger each line's rise. */
const LINE_DELAY = ["[--line:0]", "[--line:1]"] as const;

export function HeroSection() {
  return (
    /* overflow-x-clip: the stats marquee track is wider than the viewport by
       design; clip here so a transform never widens the page on phones. */
    <section className="overflow-x-clip pt-8 md:pt-[3.69rem]">
      <div className="relative">
      <div className="hero-message-grid relative mx-auto w-full max-w-[85rem] px-5 md:px-10">
        <div className="hero-message-copy">
          <p className="home-label">
            <DecodeLabel text="Student-run nonprofit" />
          </p>
          {/* Each line rises out of its own mask (.home-rise, CSS only). */}
          <h1 className="home-title mt-5 text-center text-[3.1rem] sm:text-[4.25rem] lg:text-[5.5rem] xl:text-[6.5rem]">
            {HEADLINE_LINES.map((line, index) => (
              <span key={index} className={`home-rise ${LINE_DELAY[index]}`}>
                <span>{line}</span>
              </span>
            ))}
          </h1>
          <p className="mx-auto mt-6 max-w-[44rem] text-center text-base text-[var(--home-ink-soft)] sm:text-lg">
            We&apos;re a student-run nonprofit. Start with Python, try a web
            project, or learn to build with AI at your own pace.
          </p>
          <p className="hero-rotate mt-4 flex flex-wrap items-center justify-center gap-x-2 text-base font-semibold sm:text-lg">
            Free lessons in
            <Rotate words={TRACK_NAMES} className="home-rotate-chip" />
          </p>
          <div className="hero-message-actions mt-8 flex flex-wrap items-center justify-center gap-2">
            <Magnetic>
              <a href={COURSES_HREF} className="home-btn home-btn-fill">Explore courses</a>
            </Magnetic>
            <a href={ABOUT_HREF} className="home-btn home-btn-outline">Our Story</a>
          </div>
          <p className="mt-4 text-center text-sm text-[var(--home-ink-quiet)]">
            New to coding?{" "}
            <a href={FIRST_LESSON_HREF} className="home-arrow-link !inline-flex">
              Start with Python lesson one <span className="home-arrow">→</span>
            </a>
          </p>
        </div>
        <KodaGreeting />
      </div>
      </div>

      <div className="home-stats-roadmap mt-10 md:mt-14">
        <svg
          className="home-stats-route home-stats-route-wide"
          viewBox="0 0 1000 200"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path className="home-stats-route-base" d="M0 110 C40 78 64 78 100 110 S164 142 200 110 S264 78 300 110 S364 142 400 110 S464 78 500 110 S564 142 600 110 S664 78 700 110 S764 142 800 110 S864 78 900 110 S964 142 1000 110" />
          <path className="home-stats-route-center" d="M0 110 C40 78 64 78 100 110 S164 142 200 110 S264 78 300 110 S364 142 400 110 S464 78 500 110 S564 142 600 110 S664 78 700 110 S764 142 800 110 S864 78 900 110 S964 142 1000 110" />
        </svg>
        <svg
          className="home-stats-route home-stats-route-mobile"
          viewBox="0 0 64 500"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path className="home-stats-route-base" d="M32 0 C48 20 16 30 32 50 S48 80 32 100 S16 130 32 150 S48 180 32 200 S16 230 32 250 S48 280 32 300 S16 330 32 350 S48 380 32 400 S16 430 32 450 S48 480 32 500" />
          <path className="home-stats-route-center" d="M32 0 C48 20 16 30 32 50 S48 80 32 100 S16 130 32 150 S48 180 32 200 S16 230 32 250 S48 280 32 300 S16 330 32 350 S48 380 32 400 S16 430 32 450 S48 480 32 500" />
        </svg>
        <ul className="home-stats-list" aria-label="Impact statistics">
          {IMPACT_STATS.map((stat) => (
            <li key={stat.label} className="home-stat-stop">
              <div className="home-stat-content">
                <p className="home-stat-value home-serif">
                  <CountUp to={stat.to} suffix={stat.suffix} />
                </p>
                <p className="home-stat-label">{stat.label}</p>
              </div>
              <span className="home-stat-marker" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
