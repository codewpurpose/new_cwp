import "./cartoon-home.css";
import { SiteHeader } from "@/components/SiteHeader";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeHackathon } from "@/components/home/hackathon/HomeHackathon";
import { HomeStatement } from "@/components/home/HomeStatement";
import { HomeTracks } from "@/components/home/HomeTracks";
import { HomeCourses } from "@/components/home/HomeCourses";
import { HomeAround } from "@/components/home/HomeAround";
import { HomeBinary } from "@/components/home/HomeBinary";
import { SecuritySection } from "@/components/SecuritySection";
import { DiscordCtaSection } from "@/components/DiscordCtaSection";
import { FaqSection } from "@/components/FaqSection";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { SiteFooter } from "@/components/SiteFooter";
import { getChapters } from "@/lib/learn-nav";
import { TRACK_ROUTES } from "@/lib/learn-routes";
import type { LearnTrackId } from "@/lib/learn-types";

const LESSON_COUNT = (Object.keys(TRACK_ROUTES) as LearnTrackId[]).reduce((total, track) => total + getChapters(track).length, 0);

export default function Home() {
  return (
    <div className="cartoon-home">
      <SiteHeader />
      <main id="main-content" className="home-flow">
        <HomeHero lessonCount={LESSON_COUNT} />
        <HomeHackathon />
        <HomeStatement />
        <HomeBinary />
        <HomeCourses />
        <HomeAround />
        <HomeTracks />
        <SecuritySection />
        <FaqSection label="03 / Questions" />
        <DiscordCtaSection />
        <FinalCtaSection />
      </main>
      <SiteFooter />
    </div>
  );
}
