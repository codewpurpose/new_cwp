import { DiscordIcon } from "@/components/icons";
import { Shine, StarButton } from "@/components/Fx";
import { RiseText } from "@/components/RiseText";
import { DISCORD_HREF } from "@/lib/links";

/** Night-green band inviting students into the CWP Discord, as on the CWP Events site. */
export function DiscordCtaSection() {
  return (
    <section aria-labelledby="discord-cta-title" className="scroll-mt-24">
      <div className="mx-auto w-full max-w-[85rem] px-5 md:px-10">
        <div className="home-dark relative overflow-hidden rounded-xl px-5 py-12 sm:px-8 md:px-16 md:py-16">
          <span aria-hidden="true" className="home-watermark -bottom-8 -right-4 text-[10rem] md:-bottom-12 md:text-[18rem]">
            &lt;♡&gt;
          </span>
          <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="home-label">
                <Shine text="CWP Discord" dark />
              </p>
              <RiseText
                id="discord-cta-title"
                text="Come say hi on our Discord"
                className="home-serif mt-4 max-w-2xl text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.05]"
              />
              <p className="mt-4 max-w-xl text-[15px] leading-[1.6] text-[var(--home-ink-soft)] md:text-base">
                Ask questions, share what you&apos;re building, and hear about new lessons and events.
              </p>
            </div>
            <StarButton href={DISCORD_HREF} className="home-btn shrink-0 self-start md:self-auto">
              <DiscordIcon className="h-4 w-4" />
              Join our Discord
            </StarButton>
          </div>
        </div>
      </div>
    </section>
  );
}
