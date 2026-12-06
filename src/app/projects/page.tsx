import type { Metadata } from "next";
import { HeroPill } from "@/components/heroes/HeroBits";
import { InlineHero } from "@/components/heroes/MotionHeroes";
import { PageShell } from "@/components/PageShell";
import { ProjectFilter, type ProjectCardItem } from "@/components/projects/ProjectFilter";
import { COURSES_HREF, PLAYGROUND_HREF, PROJECTS_HREF } from "@/lib/links";
import { PROJECTS, PROJECT_TRACKS, trackLabel } from "@/lib/projects";

const DESCRIPTION =
  "Free, beginner-friendly build projects in Python, HTML and CSS, and machine learning. Follow short steps, peek at hints, and run everything in your browser.";

export const metadata: Metadata = {
  title: "Projects",
  description: DESCRIPTION,
  alternates: { canonical: PROJECTS_HREF },
  openGraph: {
    title: "Projects | CodeWithPurpose",
    description: DESCRIPTION,
    url: PROJECTS_HREF,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects | CodeWithPurpose",
    description: DESCRIPTION,
  },
};

const HOW_IT_GOES = [
  { title: "Pick one that sounds fun", body: "Each project is small enough to finish and starts from code that already runs." },
  { title: "Follow the steps", body: "Short steps, each with a hint tucked away for when you get stuck." },
  { title: "Check, then stretch", body: "Compare with an example solution, then try the stretch goal to make it yours." },
] as const;

export default function ProjectsPage() {
  // Only what a card draws crosses into the client filter, not the code.
  const items: ProjectCardItem[] = PROJECTS.map((project) => ({
    slug: project.slug,
    href: `${PROJECTS_HREF}${project.slug}/`,
    track: project.track,
    trackLabel: trackLabel(project.track),
    title: project.title,
    pitch: project.pitch,
    skills: project.skills,
  }));

  return (
    <PageShell>
      <InlineHero
        label="Projects"
        title="Build something real, one small step at a time"
        headline={
          <>
            Build <HeroPill name="braces" /> <em>something real</em>, one small step <HeroPill name="desk" /> at a time
          </>
        }
        description="Guided projects for when you've learned a little and want to make something with it. Everything runs free in your browser, with nothing to install."
      />

      <section aria-label="How a project goes">
        <ol className="mx-auto grid w-full max-w-[85rem] gap-x-8 gap-y-6 px-5 md:grid-cols-3 md:px-10">
          {HOW_IT_GOES.map((item, index) => (
            <li key={item.title} className="home-rule flex gap-4 pt-5">
              <span aria-hidden="true" className="home-title text-[2.5rem] leading-none text-[var(--home-forest)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h2 className="home-serif text-[1.25rem] leading-tight text-[var(--home-ink)]">{item.title}</h2>
                <p className="mt-1.5 text-[0.9375rem] leading-[1.55] text-[var(--home-ink-soft)]">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="all-projects" className="py-12 md:py-16">
        <div className="mx-auto w-full max-w-[85rem] px-5 md:px-10">
          <h2 id="all-projects" className="sr-only">
            All projects
          </h2>
          <ProjectFilter items={items} tracks={PROJECT_TRACKS} />

          <div className="mt-14 rounded-2xl bg-[#dbefdb]/60 px-6 py-6 md:flex md:items-center md:justify-between md:gap-8 md:px-8">
            <p className="max-w-2xl text-[0.9375rem] leading-[1.6] text-[var(--home-moss)]">
              Want to brush up first? Every project links to the course chapters that help, and the
              playground is always open if you&apos;d rather just tinker.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 md:mt-0">
              <a href={COURSES_HREF} className="home-btn home-btn-outline">
                Browse courses
              </a>
              <a href={PLAYGROUND_HREF} className="home-btn home-btn-outline">
                Open the playground
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
