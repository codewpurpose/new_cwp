import { DONATE_HREF, JOIN_HREF } from "@/lib/links";

/** The closing section: a huge title and two pill actions on paper, before the night-green footer. */
export function FinalCtaSection() {
  return (
    <section id="join" className="relative scroll-mt-24 overflow-hidden pb-20 md:pb-32">
      <span aria-hidden="true" className="home-watermark home-watermark-light -left-6 top-1/2 -translate-y-1/2 text-[14rem] md:text-[26rem]">
        &lt;♡&gt;
      </span>
      <div className="relative mx-auto flex w-full max-w-[85rem] flex-col items-center px-5 text-center md:px-10">
        <p className="home-label">Get involved</p>
        <h2 className="home-title mt-6 text-[2.2rem] sm:text-[4rem] md:text-[6rem]">
          Teach with <em>CodeWithPurpose</em>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-[15px] leading-[1.6] text-[var(--home-ink-soft)] md:text-lg">
          Help run a workshop, mentor a student, or contribute to a course.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-2">
          <a href={JOIN_HREF} className="home-btn home-btn-fill">Volunteer</a>
          <a href={DONATE_HREF} className="home-btn home-btn-outline">Donate</a>
        </div>
      </div>
    </section>
  );
}
