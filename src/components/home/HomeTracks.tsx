import { Marquee } from "@/components/FxLoop";
import { TRACK_ROUTES } from "@/lib/learn-routes";
import type { LearnTrackId } from "@/lib/learn-types";

const TRACKS = (Object.keys(TRACK_ROUTES) as LearnTrackId[]).map((id) => TRACK_ROUTES[id].title.toUpperCase());
const ROWS = [`${TRACKS.join(" ✦ ")} ✦ `, "At your own pace ✦ No experience needed ✦ Always free ✦ "];

/** Every track as a huge scrolling line, the way the events site lists languages. */
export function HomeTracks() {
  return (
    <section aria-labelledby="tracks-title">
      <h2 id="tracks-title" className="sr-only">
        What you can learn
      </h2>
      <p aria-hidden="true" className="home-label justify-center">
        What you can learn
      </p>
      <p className="sr-only">{TRACKS.join(", ")}</p>
      <div aria-hidden="true" className="home-tracks mt-6">
        <Marquee rows={ROWS} className="home-title px-3 text-[clamp(2.6rem,7vw,6.5rem)]" />
      </div>
    </section>
  );
}
