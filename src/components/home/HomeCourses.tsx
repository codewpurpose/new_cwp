import Link from "next/link";
import { DecodeLabel, Spot } from "@/components/Fx";
import { Render, type RenderName } from "@/components/home/Render";
import { COURSES_HREF, PYTHON_COURSE_HREF, VIBECODING_COURSE_HREF } from "@/lib/links";

interface Course {
  readonly title: string;
  readonly body: string;
  readonly href: string;
  readonly render: RenderName;
  readonly chip: string;
}

const COURSES: readonly Course[] = [
  {
    title: "Python for Complete Beginners",
    body: "Write your first Python programs and practise with variables, loops, and functions.",
    href: PYTHON_COURSE_HREF,
    render: "desk",
    chip: "Start here",
  },
  {
    title: "Vibecoding 101",
    body: "Build apps with AI tools like Cursor and Copilot while you learn how the code works.",
    href: VIBECODING_COURSE_HREF,
    render: "enter",
    chip: "Build with AI",
  },
];

/** The two starter courses as big picture cards. */
export function HomeCourses() {
  return (
    <section id="courses" aria-labelledby="courses-title" className="scroll-mt-24">
      <div className="mx-auto w-full max-w-[85rem] px-5 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="home-label">
              <DecodeLabel text="01 / Courses" />
            </p>
            <h2 id="courses-title" className="home-serif mt-4 text-[clamp(2rem,4vw,3.25rem)] leading-[1.04]">
              Pick a place <em>to start</em>
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-[1.6] text-[var(--home-ink-soft)] md:text-base">
              Try Python from the beginning, or learn to build with AI tools.
            </p>
          </div>
          <Link href={COURSES_HREF} className="home-underline-link">
            Browse all courses
          </Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {COURSES.map((course) => (
            <Spot key={course.title} className="home-spot home-course flex h-full flex-col">
              <div className="relative -mx-6 -mt-6 aspect-[16/10] overflow-hidden md:-mx-8 md:-mt-8">
                <Render name={course.render} sizes="(min-width: 768px) 42vw, 92vw" className="home-course-img" />
              </div>
              <span className="home-chip mt-6 self-start">{course.chip}</span>
              <h3 className="home-serif mt-4 text-[1.75rem] leading-[1.1]">{course.title}</h3>
              <p className="mb-6 mt-3 text-[15px] leading-[1.6] text-[var(--home-ink-soft)]">{course.body}</p>
              <a href={course.href} target="_blank" rel="noreferrer" className="home-btn home-btn-fill mt-auto self-start">
                Enrol free <span aria-hidden="true">↗</span>
              </a>
            </Spot>
          ))}
        </div>
      </div>
    </section>
  );
}
