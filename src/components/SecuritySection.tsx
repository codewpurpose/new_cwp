import { CONGRESS_LETTER_HREF } from "@/lib/links";
import { DecodeLabel } from "@/components/Fx";

export function SecuritySection() {
  return (
    <div id="recognition" className="scroll-mt-24">
      <section>
        <div className="mx-auto w-full max-w-[85rem] px-5 md:px-10">
          <div className="home-dark relative overflow-hidden rounded-xl px-5 py-10 sm:px-8 sm:py-12 md:px-16 md:py-20">
            <span aria-hidden="true" className="home-watermark -bottom-6 -right-4 text-[11rem] md:-bottom-10 md:text-[20rem]">
              cwp
            </span>
            <div className="relative">
              <p className="home-label">
              <DecodeLabel text="02 / Congressional recognition · 2026" />
            </p>
              <h2 className="home-serif mt-6 max-w-[20ch] text-[2.1rem] leading-[1.08] sm:text-[2.75rem] md:text-[3.75rem]">
                <span aria-hidden="true">“</span>Tremendous leadership and <em>service</em> to your community.<span aria-hidden="true">”</span>
              </h2>
              <p className="mt-6 max-w-[36rem] text-[15px] text-[var(--home-ink-soft)] md:text-base">
                Representative Mark DeSaulnier of the U.S. House of
                Representatives recognised CodeWithPurpose for our work bringing
                free coding education to students in more than 150 countries.
              </p>
              <p className="mt-3 text-sm text-[var(--home-ink-quiet)]">
                Representative Mark DeSaulnier · March 4, 2026
              </p>
              <div className="mt-8">
                <a
                  href={CONGRESS_LETTER_HREF}
                  target="_blank"
                  rel="noreferrer"
                  className="home-btn home-btn-fill"
                >
                  Read the letter <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
