import type { Metadata } from "next";
import { DecodeLabel } from "@/components/Fx";
import Link from "next/link";
import { HeroTitle, PageSection } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { Reveal } from "@/components/Reveal";
import { CONTACT_HREF, COURSES_HREF, HCB_DONATE_EMBED_SRC } from "@/lib/links";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Support free coding courses and workshops from CodeWithPurpose.",
  alternates: { canonical: "/donate/" },
  openGraph: {
    title: "Donate | CodeWithPurpose",
    description:
      "Support free coding courses and workshops from CodeWithPurpose.",
    url: "/donate/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Donate | CodeWithPurpose",
    description:
      "Support free coding courses and workshops from CodeWithPurpose.",
  },
};

const impactAreas = [
  {
    title: "Free courses",
    body: "Support free lessons in Python, web development, and other subjects.",
  },
  {
    title: "Workshops & outreach",
    body: "Support coding workshops and help more students hear about them.",
  },
  {
    title: "Curriculum development",
    body: "Help the team create lessons and maintain the learning platform.",
  },
];

export default function DonatePage() {
  return (
    <PageShell>
      <section className="relative overflow-hidden border-b-[0.5px] border-[var(--home-hairline)] bg-[var(--home-page)] pt-12 pb-14 md:pt-20 md:pb-24">
        <div aria-hidden="true" className="cwp-hero-bg absolute inset-0" />
        <div className="relative mx-auto grid w-full max-w-[85rem] items-start gap-10 px-5 md:px-10 lg:grid-cols-2">
          <Reveal>
            <p className="home-label mb-5">Donate</p>
            <HeroTitle title="Help a student start learning today" accent="start learning" />
            <p className="mt-5 max-w-xl text-lg leading-[1.5] text-[var(--home-ink-soft)]">
              Donations help us keep our courses and workshops free.
              CodeWithPurpose is fiscally sponsored by Hack Club.
            </p>
            <p className="mt-4 max-w-xl text-[15px] leading-[1.6] text-[var(--home-ink-soft)]">
              Choose an amount in the form. Questions about supporting our work?
              We&apos;d be glad to hear from you.
            </p>
            <div className="mt-8">
              <Link href={CONTACT_HREF} className="home-btn home-btn-outline">
                Contact Us
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="home-card rounded-[20px] p-2 sm:p-4 md:p-6">
              <iframe
                src={HCB_DONATE_EMBED_SRC}
                name="donateFrame"
                title="Donate to CodeWithPurpose via Hack Club"
                allowFullScreen
                loading="eager"
                referrerPolicy="strict-origin-when-cross-origin"
                className="hcb-donate-iframe w-full border-none"
              />
              <p className="mt-3 px-1 text-center text-[13px] text-[var(--home-ink-quiet)]">
                Having trouble with the embedded form?{" "}
                <a
                  href={HCB_DONATE_EMBED_SRC}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[var(--home-fern)] underline-offset-2"
                >
                  Open it in a new tab.
                </a>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <PageSection className="border-t-[0.5px] border-[var(--home-hairline)]">
        <h2 className="home-serif text-[1.75rem] md:text-[2.25rem]">What your support helps fund</h2>
        <div className="mt-6 divide-y divide-[var(--home-hairline)] border-y border-[var(--home-hairline)]">
          {impactAreas.map((area, index) => (
            <Reveal key={area.title} delay={index * 0.06} className="h-full">
              <div className="grid gap-2 py-6 md:grid-cols-[1fr_2fr] md:gap-8">
                <h3 className="text-xl">{area.title}</h3>
                <p className="max-w-2xl text-[15px] leading-[1.55] text-[var(--home-ink-soft)]">
                  {area.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </PageSection>

      <PageSection className="home-dark border-t-[0.5px] border-[var(--home-hairline)]">
        <div className="mx-auto max-w-3xl text-center text-[#dbefdb]">
          <p className="home-label mb-4">
            <DecodeLabel text="Courses" />
          </p>
          <h2 className="home-serif text-[1.75rem] text-[#f9f9f9] md:text-[2.5rem]">
            See what students are <em>learning</em>
          </h2>
          <p className="mt-4 text-base leading-[1.6]">
            Browse the courses your support helps keep free.
          </p>
          <Link
            href={COURSES_HREF}
            className="home-btn home-btn-fill mt-8 !border-[#dbefdb] !bg-[#dbefdb] !text-[#1e3c2c]"
          >
            Browse courses
          </Link>
        </div>
      </PageSection>
    </PageShell>
  );
}
