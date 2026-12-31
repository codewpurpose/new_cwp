import { DecodeLabel } from "@/components/Fx";
import {
  COURSES_HREF,
  PYTHON_COURSE_HREF,
  VIBECODING_COURSE_HREF,
} from "@/lib/links";
import {
  PythonSproutArt,
  VibecodingArt,
} from "@/components/art/ProductArt";

export function ProductSection() {
  return (
    <div id="courses" className="scroll-mt-24">
      <section>
        <div className="mx-auto w-full max-w-[85rem] px-5 md:px-10">
          <div className="border-y border-[var(--home-hairline)] py-9 md:py-14">
            <div className="md:flex md:items-end md:justify-between md:gap-8">
              <div>
                <p className="home-label">
                  <DecodeLabel text="01 / Courses" />
                </p>
                <h2 className="home-serif mt-4 text-[2rem] leading-[1.04] md:text-[3rem]">
                  Pick a place <em>to start</em>
                </h2>
                <p className="mt-3 max-w-2xl text-[15px] leading-[1.6] text-[var(--home-ink-soft)] md:text-base">
                  Try Python from the beginning, or learn to build with AI tools.
                </p>
              </div>
              <a href={COURSES_HREF} className="home-arrow-link mt-4 shrink-0 md:mt-0">Browse all courses</a>
            </div>
            <div className="mt-8 grid border-t border-[var(--home-hairline)] md:mt-10 md:grid-cols-2">
              <div className="art-host flex flex-col gap-8 border-b border-[var(--home-hairline)] py-8 md:flex-row md:items-center md:justify-between md:gap-8 md:border-b-0 md:border-r md:pr-10">
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg md:text-xl">Python for Complete Beginners</h3>
                  <p className="mt-3 text-[15px] leading-[1.5] text-[var(--home-ink-soft)] md:text-base">
                    Write your first Python programs and practise with variables,
                    loops, and functions.
                  </p>
                  <a
                    href={PYTHON_COURSE_HREF}
                    target="_blank"
                    rel="noreferrer"
                    className="home-arrow-link mt-5"
                  >
                    Enrol free <span className="home-arrow">→</span>
                  </a>
                </div>
                <PythonSproutArt />
              </div>
              <div className="art-host flex flex-col gap-8 py-8 md:flex-row md:items-center md:justify-between md:gap-8 md:pl-10">
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg md:text-xl">Vibecoding 101</h3>
                  <p className="mt-3 text-[15px] leading-[1.5] text-[var(--home-ink-soft)] md:text-base">
                    Build apps with AI tools like Cursor and Copilot while you
                    learn how the code works.
                  </p>
                  <a
                    href={VIBECODING_COURSE_HREF}
                    target="_blank"
                    rel="noreferrer"
                    className="home-arrow-link mt-5"
                  >
                    Enrol free <span className="home-arrow">→</span>
                  </a>
                </div>
                <VibecodingArt />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
