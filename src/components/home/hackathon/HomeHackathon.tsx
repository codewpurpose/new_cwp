import Link from "next/link";
import { DecodeLabel, Magnetic } from "@/components/Fx";
import { EVENTS_HREF, HACKATHON_HREF } from "@/lib/links";
import { KodaPeek } from "@/components/koda/KodaPeek";
import { HackathonKeys } from "./HackathonKeys";

/** True today. No date: it hasn't been picked, so nothing here names one. */
const FACTS = ["Free", "3 days", "Online, on Discord", "Ages 13+", "Teams of up to 3", "Any language"] as const;

/** Home-page promo for the first hackathon, sending people to the events site. */
export function HomeHackathon() {
  return (
    <section aria-labelledby="home-hackathon-title" className="px-5 pt-16 pb-12 md:px-10 md:pb-20">
      <div className="relative mx-auto w-full max-w-[85rem]">
        <KodaPeek clip="heart" className="left-6 md:left-12 lg:[--koda-w:10rem] lg:[--koda-tuck:3.75rem]" />
        <div className="home-dark relative z-[1] mx-auto grid w-full max-w-[85rem] grid-cols-[minmax(0,1fr)] overflow-hidden rounded-xl lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center">
          <HackathonKeys />
          <div className="relative min-w-0 px-5 pb-10 sm:px-8 md:px-12 lg:order-first lg:py-16">
            <p className="home-label mb-4">
              <DecodeLabel text="coming soon · date to be announced" />
            </p>
            <h2 id="home-hackathon-title" className="home-title text-[clamp(2.4rem,7vw,4.75rem)] leading-[0.92]">
              Our first <em>hackathon</em>
            </h2>
            <p className="mt-5 max-w-xl text-[clamp(1.05rem,1.4vw,1.15rem)] leading-[1.55] text-[var(--home-ink-soft)]">
              Three days to build anything you like, online on our Discord. Beginners are very welcome.
            </p>
            <ul aria-label="Hackathon at a glance" className="mt-5 flex flex-wrap gap-1.5">
              {FACTS.map((fact) => (
                <li key={fact} className="home-hack-chip">
                  {fact}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-2">
              <Magnetic>
                <a href={EVENTS_HREF} target="_blank" rel="noreferrer" className="home-btn home-btn-fill">
                  Visit the events site <span aria-hidden="true">↗</span>
                </a>
              </Magnetic>
              <Link href={HACKATHON_HREF} className="home-btn home-btn-outline">
                Hackathon details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
