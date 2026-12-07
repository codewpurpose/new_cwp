import Link from "next/link";
import { FloatTile } from "@/components/home/FloatTile";
import { Render } from "@/components/home/Render";
import { RiseText } from "@/components/RiseText";
import { ABOUT_HREF } from "@/lib/links";
import { BigStats } from "@/components/home/BigStats";

/** What CWP is in one line, with two stills drifting at the edges, then the figures. */
export function HomeStatement() {
  return (
    <section aria-labelledby="statement-title" className="relative overflow-hidden py-6 md:py-10">
      <FloatTile speed={-60} order={0} className="-left-[2%] top-[10%] hidden w-[13%] aspect-[4/5] md:block">
        <Render name="logo" sizes="13vw" />
      </FloatTile>
      <FloatTile speed={40} order={1} className="right-[5%] top-[2%] hidden w-[9%] aspect-square md:block">
        <Render name="braces" sizes="9vw" />
      </FloatTile>
      <div className="relative mx-auto flex w-full max-w-[85rem] flex-col items-center px-5 text-center md:px-10">
        <p aria-hidden="true" className="home-dots" />
        <RiseText
          id="statement-title"
          text="A student-run nonprofit teaching anyone, anywhere, to code."
          className="home-serif mt-6 max-w-[22ch] text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.08]"
        />
        <p className="home-serif mt-2 text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.08]">
          <em>Free, for all.</em>
        </p>
        <p className="mt-6 max-w-xl text-[15px] leading-[1.6] text-[var(--home-ink-soft)] md:text-base">
          We make tech education free and accessible for everyone, everywhere, and the U.S. House of
          Representatives recognised us for it.
        </p>
        <Link href={ABOUT_HREF} className="home-underline-link mt-5">
          Read our story
        </Link>
      </div>
      <BigStats className="relative mt-14 md:mt-20" />
    </section>
  );
}
