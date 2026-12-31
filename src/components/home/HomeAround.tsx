import Link from "next/link";
import { DecodeLabel } from "@/components/Fx";
import { FloatTile } from "@/components/home/FloatTile";
import { Render } from "@/components/home/Render";
import { CHAPTERS_HREF, DONATE_HREF, IMPACT_HREF, JOIN_HREF, PLAYGROUND_HREF } from "@/lib/links";

const ROWS = [
  { title: "Workshops", note: "Bring one to your school", href: `${JOIN_HREF}#host-workshop` },
  { title: "Chapters", note: "CodeWithPurpose India and more", href: CHAPTERS_HREF },
  { title: "Playground", note: "Run real Python in your browser", href: PLAYGROUND_HREF },
  { title: "Stories", note: "What students made", href: IMPACT_HREF },
  { title: "Donate", note: "Help keep it free", href: DONATE_HREF },
] as const;

/** Every other part of CWP as one numbered list on a night band, as on the events site. */
export function HomeAround() {
  return (
    <section aria-labelledby="around-title">
      <div className="mx-auto w-full max-w-[85rem] px-5 md:px-10">
        <div className="home-dark relative overflow-hidden rounded-xl px-5 py-10 sm:px-8 md:px-14 md:py-14">
          <FloatTile speed={-30} order={0} className="right-10 top-10 hidden w-[15rem] aspect-[4/5] lg:block">
            <Render name="workshop" sizes="15rem" />
          </FloatTile>
          <p className="home-label relative">
            <DecodeLabel text="Around CodeWithPurpose" />
          </p>
          <h2 id="around-title" className="sr-only">
            Around CodeWithPurpose
          </h2>
          <ol className="relative mt-6 lg:max-w-[calc(100%-18rem)]">
            {ROWS.map((row, index) => (
              <li key={row.title} className="home-rule first:border-t-0">
                <Link href={row.href} className="home-row-link flex items-center gap-4 py-4 md:gap-8 md:py-5">
                  <span className="font-[family-name:var(--font-home-mono)] text-xs text-[var(--home-ink-quiet)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="home-row-text home-serif flex-1 text-[clamp(1.75rem,3.4vw,2.75rem)] leading-none">
                    {row.title}
                  </span>
                  <span className="hidden text-sm text-[var(--home-ink-soft)] sm:inline">
                    {row.note} <span aria-hidden="true">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
