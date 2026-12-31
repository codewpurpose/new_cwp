import type { Metadata } from "next";
import { DecodeLabel } from "@/components/Fx";
import Link from "next/link";
import { PageHero, PageSection, PhotoGrid } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { Reveal } from "@/components/Reveal";
import CountUp from "@/components/reactbits/CountUp";
import GlareHover from "@/components/reactbits/GlareHover";
import Magnet from "@/components/reactbits/Magnet";
import { IMPACT_STATS } from "@/lib/stats";
import { TopicCover } from "@/components/TopicCover";
import { images } from "@/lib/images";
import { posts } from "@/lib/posts";
import { CONGRESS_LETTER_HREF, DONATE_HREF, SUBSTACK_EMBED_SRC } from "@/lib/links";

/**
 * Impact and the blog, on one page.
 *
 * They were two routes making the same argument from opposite ends — the
 * numbers, and the students behind them — and each was weaker alone. `/blog`
 * now redirects here (see next.config.ts). Individual posts keep their own
 * `/blog/<slug>` URLs: those are linked from outside and there is no reason to
 * move them.
 */
export const metadata: Metadata = {
  title: "Impact & Stories",
  description:
    "6,000+ students across 150+ countries, and the stories behind the numbers.",
  alternates: { canonical: "/impact/" },
  openGraph: {
    title: "Impact & Stories | CodeWithPurpose",
    description:
      "6,000+ students across 150+ countries, and the stories behind the numbers.",
    url: "/impact/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Impact & Stories | CodeWithPurpose",
    description:
      "6,000+ students across 150+ countries, and the stories behind the numbers.",
  },
};

export default function ImpactPage() {
  return (
    <PageShell>
      <PageHero
        accent="150+ countries"
        label="Stories"
        title="Students in 150+ countries"
        description="Students use CodeWithPurpose from San Francisco, Lagos, Bangalore, São Paulo, and many other places. The courses are free."
        image={images.heroStudent}
        imageAlt="Student smiling while learning to code"
      >
        <Link href={DONATE_HREF} className="home-btn home-btn-fill">
          Support Our Mission
        </Link>
      </PageHero>

      <PageSection>
        {/* 2 → 3 → 5 so phones never stretch five cards across, and the lone
            fifth card below sm is centred rather than left-aligned as an orphan. */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 md:gap-4">
          {IMPACT_STATS.map((stat, index) => (
            <Reveal
              key={stat.label}
              delay={index * 0.07}
              className="h-full max-sm:last:col-span-2 max-sm:last:w-full max-sm:last:max-w-[calc(50%-0.375rem)] max-sm:last:justify-self-center"
            >
              <div

                className="home-card home-lift h-full rounded-xl px-3 py-6 text-center sm:px-4 sm:py-8 md:px-6"
              >
                <p className="home-serif text-[1.75rem] leading-none text-[#3e7f5c] sm:text-[2rem] md:text-[2.75rem]">
                  <CountUp to={stat.to} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-[13px] leading-snug text-[var(--home-ink-soft)] sm:mt-3 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </PageSection>

      <PageSection className="border-t-[0.5px] border-[var(--home-hairline)]">
        <p className="home-label mb-4">
          <DecodeLabel text="01 / In person" />
        </p>
        <h2 className="home-serif text-[1.75rem] md:text-[2.25rem]">
          In classrooms and <em>workshops</em>
        </h2>
        <p className="mt-3 max-w-2xl text-[var(--home-ink-soft)]">
          Students learn with volunteers at classrooms, workshops, and community
          events.
        </p>
        <div className="mt-8">
          <PhotoGrid photos={images.gallery} columns={4} />
        </div>
        <div className="mt-14 border-t-[0.5px] border-[var(--home-hairline)] pt-10">
          <h3 className="home-serif text-[1.5rem] md:text-[1.875rem]">
            At the Dublin hackathon
          </h3>
          <p className="mt-3 max-w-2xl text-[var(--home-ink-soft)]">
            CodeWithPurpose sponsored this hackathon, giving student teams space
            to explore ideas, build with code, and work side by side.
          </p>
          <div className="mt-8">
            <PhotoGrid
              photos={images.dublinHackathon}
              columns={3}
            />
          </div>
        </div>
      </PageSection>

      <PageSection className="bg-[var(--home-grey-450)]">
        <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <GlareHover className="home-card rounded-[20px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={images.congressLetter}
                alt="Congressional recognition letter"
                className="w-full object-cover"
              />
            </GlareHover>
          </Reveal>
          <Reveal delay={0.1} className="min-w-0">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#397554]">
              Congressional Recognition · 2026
            </p>
            <h2 className="home-serif mt-4 text-[1.75rem] md:text-[2.25rem]">
              Recognised by <em>Congress</em>
            </h2>
            <p className="mt-4 text-[var(--home-ink-soft)]">
              Representative Mark DeSaulnier of the U.S. House of Representatives
              formally recognised our work bringing free coding education to
              students who might not otherwise have access.
            </p>
            <Magnet className="mt-6">
              <a
                href={CONGRESS_LETTER_HREF}
                target="_blank"
                rel="noreferrer"
                className="home-btn home-btn-moss"
              >
                Read the letter
              </a>
            </Magnet>
          </Reveal>
        </div>
      </PageSection>

      <PageSection className="border-t-[0.5px] border-[var(--home-hairline)]">
        <p className="home-label mb-4">
          <DecodeLabel text="02 / Stories" />
        </p>
        <h2 className="home-serif text-[1.75rem] md:text-[2.25rem]">
          Stories from <em>students and volunteers</em>
        </h2>
        <p className="mt-3 max-w-2xl text-[var(--home-ink-soft)]">
          Updates about our courses, students, and volunteers.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {posts.map((post, index) => (
            <Reveal key={post.slug} delay={index * 0.08}>
              <Link
                href={`/blog/${post.slug}/`}
                className="home-card home-lift home-template-row group block overflow-hidden rounded-[20px]"
              >
                {/* A leaf-green glare sweeps the cover on hover or focus. */}
                <GlareHover glareOpacity={0.6}>
                  <TopicCover variant={post.cover} className="aspect-[16/9] w-full" />
                </GlareHover>
                <div className="p-6 md:p-8">
                  <p className="text-[11px] uppercase tracking-[0.12em] text-[var(--home-ink-quiet)]">
                    {post.date}
                  </p>
                  {/* h3, not h2: this section already owns the h2 above. */}
                  <h3 className="mt-2 text-xl md:text-2xl">{post.title}</h3>
                  <p className="mt-3 text-[15px] leading-[1.55] text-[var(--home-ink-soft)]">
                    {post.excerpt}
                  </p>
                  <p className="home-arrow-link mt-5">
                    Read the story{" "}
                    <span className="home-row-arrow text-[#397554]">→</span>
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </PageSection>

      <PageSection className="border-t-[0.5px] border-[var(--home-hairline)] bg-[var(--home-grey-450)]">
        <div className="mx-auto max-w-3xl text-center">
          <p className="home-label mb-4">
            <DecodeLabel text="03 / Newsletter" />
          </p>
          <h2 className="home-serif text-[1.75rem] md:text-[2.25rem]">
            Get our stories in <em>your inbox</em>
          </h2>
          <p className="mt-3 text-[var(--home-ink-soft)]">
            We write about our courses, students, and volunteers. Subscribe on
            Substack for new posts.
          </p>
          <div className="mt-8 flex justify-center">
            <iframe
              src={SUBSTACK_EMBED_SRC}
              title="Subscribe to the CodeWithPurpose Substack"
              scrolling="no"
              loading="lazy"
              className="h-[320px] w-full max-w-[480px] rounded-xl border-[0.5px] border-[var(--home-hairline)] bg-white"
            />
          </div>
        </div>
      </PageSection>
    </PageShell>
  );
}
