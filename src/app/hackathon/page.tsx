import type { Metadata } from "next";
import { PageHero, PageSection } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { Reveal } from "@/components/Reveal";
import Magnet from "@/components/reactbits/Magnet";
import { images } from "@/lib/images";
import { CONTACT_EMAIL_HREF, DISCORD_HREF, INSTAGRAM_HREF } from "@/lib/links";

/*
 * Facts only. The date is not picked yet, so nothing on this page names one.
 * When it is set, announce it in the Discord first, then add it here.
 */

const DESCRIPTION =
  "A free, 3-day online hackathon for students ages 13 and up, on the CodeWithPurpose Discord. Solo or in a team of up to 3, any language, beginners welcome.";

export const metadata: Metadata = {
  title: "Hackathon",
  description: DESCRIPTION,
  alternates: { canonical: "/hackathon/" },
  openGraph: {
    title: "Our first hackathon | CodeWithPurpose",
    description: DESCRIPTION,
    url: "/hackathon/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Our first hackathon | CodeWithPurpose",
    description: DESCRIPTION,
  },
};

const facts = [
  { title: "Free", body: "No entry fee, like everything CodeWithPurpose runs." },
  { title: "Online, on Discord", body: "Join from anywhere. Kickoff, questions and updates all happen in our Discord." },
  { title: "3 days", body: "Three days to build whatever you want." },
  { title: "Ages 13+", body: "Open to students aged 13 and up." },
  { title: "Solo or teams of up to 3", body: "Build on your own or team up with friends." },
  { title: "Any language", body: "Python, JavaScript, Scratch, HTML and CSS, whatever you like to build with." },
];

const steps = [
  { title: "Join the Discord", body: "That's where we'll announce the date and everything else first." },
  { title: "Find a team (or don't)", body: "Go solo or team up with up to two other people." },
  { title: "Build something", body: "Use the 3 days to make a project in any language." },
  { title: "Share it", body: "Submit your project and show everyone what you made." },
];

const faq = [
  {
    question: "When is it?",
    answer: "We haven't picked a date yet. It will run for 3 days, and we'll announce the date in our Discord first.",
  },
  {
    question: "Does it cost anything?",
    answer: "No. It's free to take part.",
  },
  {
    question: "I've never coded much. Can I still join?",
    answer: "Yes. Beginners are very welcome.",
  },
  {
    question: "How do I sign up?",
    answer: "Join our Discord. Sign-up details will be posted there once the date is set.",
  },
];

export default function HackathonPage() {
  return (
    <PageShell>
      <PageHero
        title="We're hosting our first hackathon"
        description={DESCRIPTION}
        image={images.codingLaptop}
        imageAlt="A laptop open to code"
      >
        <Magnet>
          <a href={DISCORD_HREF} target="_blank" rel="noreferrer" className="home-btn home-btn-fill">
            Join our Discord
          </a>
        </Magnet>
        <a href="#faq" className="home-btn home-btn-outline">
          Date coming soon
        </a>
      </PageHero>

      <PageSection>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {facts.map((fact, index) => (
            <Reveal key={fact.title} delay={index * 0.05} className="h-full">
              <div className="home-card home-lift h-full rounded-xl p-6 md:p-8">
                <h2 className="text-xl">{fact.title}</h2>
                <p className="mt-3 text-[15px] leading-[1.55] text-[var(--home-ink-soft)]">{fact.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </PageSection>

      <PageSection className="border-t-[0.5px] border-[var(--home-hairline)]">
        <h2 className="home-display text-[1.75rem] leading-[1.1] md:text-[2.25rem]">How it works</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="home-card rounded-xl p-6">
              <span className="font-[family-name:var(--font-home-mono)] text-sm text-[var(--home-ink-soft)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-lg">{step.title}</h3>
              <p className="mt-2 text-[15px] leading-[1.55] text-[var(--home-ink-soft)]">{step.body}</p>
            </li>
          ))}
        </ol>
      </PageSection>

      <PageSection id="faq" className="scroll-mt-28 border-t-[0.5px] border-[var(--home-hairline)]">
        <h2 className="home-display text-[1.75rem] leading-[1.1] md:text-[2.25rem]">Questions</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {faq.map((item) => (
            <div key={item.question} className="home-card rounded-xl p-6">
              <h3 className="text-lg">{item.question}</h3>
              <p className="mt-2 text-[15px] leading-[1.55] text-[var(--home-ink-soft)]">{item.answer}</p>
            </div>
          ))}
        </div>
        <div className="home-card mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl p-6 md:p-8">
          <div className="max-w-2xl">
            <h2 className="text-xl">Want to help or sponsor?</h2>
            <p className="mt-2 text-[var(--home-ink-soft)]">
              Email the team, or follow us on Instagram for updates.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`${CONTACT_EMAIL_HREF}?subject=${encodeURIComponent("CodeWithPurpose hackathon")}`}
              className="home-btn home-btn-outline"
            >
              Email the team
            </a>
            <a href={INSTAGRAM_HREF} target="_blank" rel="noreferrer" className="home-btn home-btn-outline">
              Instagram
            </a>
          </div>
        </div>
      </PageSection>
    </PageShell>
  );
}
