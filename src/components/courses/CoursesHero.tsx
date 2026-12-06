import Link from "next/link";
import { ExplorerHero } from "@/components/heroes/DocHeroes";
import { ABOUT_HREF } from "@/lib/links";

/**
 * The catalogue's opening: the shared page hero with the page's own copy. The three
 * figures are counted from the catalogue and the lesson graph by the page, never typed.
 */
export function CoursesHero({
  courses,
  chapters,
  enrolments,
}: {
  courses: number;
  chapters: number;
  enrolments: number;
}) {
  return (
    <ExplorerHero
      label="Free · Taught by students"
      title="Courses built for the curious"
      accent="the curious"
      description="Coding courses taught by students and available for free. Take a full course on Udemy or work through the interactive lessons here."
      renders={["desk", "network"]}
      meta={[`${courses} courses`, `${chapters} free interactive chapters`, `${enrolments} full courses on Udemy`]}
    >
      <a href="#catalog" className="home-btn home-btn-fill">
        Explore courses
      </a>
      <Link href={ABOUT_HREF} className="home-btn home-btn-outline">
        Our story
      </Link>
    </ExplorerHero>
  );
}
