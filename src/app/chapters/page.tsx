import type { Metadata } from "next";
import { DecodeLabel, Spot } from "@/components/Fx";
import { PageSection } from "@/components/PageHero";
import { GlobeHero } from "@/components/heroes/MotionHeroes";
import { PageShell } from "@/components/PageShell";
import { Render } from "@/components/home/Render";
import { CHAPTER_APPLICATION_HREF, HOME_HREF, INDIA_CHAPTER_HREF } from "@/lib/links";

export const metadata: Metadata = {
  title: "Chapters",
  description: "Explore CodeWithPurpose chapters and bring free coding education to your community.",
  alternates: { canonical: "/chapters/" },
};

const chapters = [
  {
    name: "CodeWithPurpose Global",
    location: "Global",
    description: "Explore free coding education and initiatives from CodeWithPurpose around the world.",
    href: HOME_HREF,
    action: "Visit global website",
    render: "globe",
  },
  {
    name: "CodeWithPurpose India",
    location: "India",
    description: "Discover the students and initiatives bringing CodeWithPurpose to communities across India.",
    href: INDIA_CHAPTER_HREF,
    action: "Explore chapter",
    render: "workshop",
  },
] as const;

export default function ChaptersPage() {
  return (
    <PageShell>
      <GlobeHero
        renders={["globe", "hello"]}
        accent="chapters"
        label="Chapters"
        title="CodeWithPurpose chapters"
        description="Students bringing free coding education to their communities, one chapter at a time."
      >
        <a href={CHAPTER_APPLICATION_HREF} className="home-btn home-btn-fill">Apply to start a chapter</a>
      </GlobeHero>
      <PageSection>
        <p className="home-label mb-4">
          <DecodeLabel text="01 / Explore" />
        </p>
        <h2 className="home-serif text-[1.625rem] md:text-[2rem]">Explore our <em>chapters</em></h2>
        <p className="mt-3 max-w-2xl text-[var(--home-ink-soft)]">
          Meet our chapters and learn about their work. As our community grows, you can find new chapters here.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {chapters.map((chapter) => (
            <article key={chapter.name}>
              <Spot className="home-spot home-course flex h-full flex-col items-start">
                <div className="relative -mx-6 -mt-6 aspect-[16/9] w-[calc(100%+3rem)] overflow-hidden md:-mx-8 md:-mt-8 md:w-[calc(100%+4rem)]">
                  <Render name={chapter.render} sizes="(min-width: 768px) 42vw, 92vw" className="home-course-img" />
                </div>
                <span className="home-chip mt-6">{chapter.location}</span>
                <h3 className="home-serif mt-5 text-[1.5rem] leading-[1.1]">{chapter.name}</h3>
                <p className="mb-6 mt-3 leading-[1.55] text-[var(--home-ink-soft)]">{chapter.description}</p>
                <a href={chapter.href} className="home-btn home-btn-outline mt-auto">{chapter.action}</a>
              </Spot>
            </article>
          ))}
        </div>
      </PageSection>
    </PageShell>
  );
}
