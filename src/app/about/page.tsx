import type { Metadata } from "next";
import { DecodeLabel } from "@/components/Fx";
import Image from "next/image";
import Link from "next/link";
import { PageSection, PhotoGrid } from "@/components/PageHero";
import { ReadmeHero } from "@/components/heroes/DocHeroes";
import { HeroActions, HeroLead } from "@/components/heroes/HeroBits";
import { PageShell } from "@/components/PageShell";
import { Reveal } from "@/components/Reveal";
import { TeamCard, type TeamMember } from "@/components/TeamCard";
import GlareHover from "@/components/reactbits/GlareHover";
import Magnet from "@/components/reactbits/Magnet";
import ScrollExpandVideo from "@/components/reactbits/ScrollExpandVideo";
import ScrollReveal from "@/components/reactbits/ScrollReveal";
import { images } from "@/lib/images";
import {
  CONGRESS_LETTER_HREF,
  CONTACT_EMAIL,
  CONTACT_EMAIL_HREF,
  COURSES_HREF,
  DONATE_HREF,
  JOIN_HREF,
} from "@/lib/links";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "A student-run nonprofit making tech education free and accessible for everyone, everywhere.",
  alternates: { canonical: "/about/" },
  openGraph: {
    title: "About Us | CodeWithPurpose",
    description:
      "A student-run nonprofit making tech education free and accessible for everyone, everywhere.",
    url: "/about/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | CodeWithPurpose",
    description:
      "A student-run nonprofit making tech education free and accessible for everyone, everywhere.",
  },
};

const UNITED_STATES = {
  name: "United States",
  flag: "🇺🇸",
} satisfies TeamMember["country"];

const INDIA = {
  name: "India",
  flag: "🇮🇳",
} satisfies TeamMember["country"];

const ETHIOPIA = {
  name: "Ethiopia",
  flag: "🇪🇹",
} satisfies TeamMember["country"];

const founders: TeamMember[] = [
  {
    name: "Shreyan Mitra",
    role: "Co-founder",
    country: UNITED_STATES,
    photo: images.team.shreyan,
    linkedin: "https://www.linkedin.com/in/shreyan-mitra-8910172b7/",
    bio: "Hey! I'm a rising senior at California High School and an aspiring research scientist. My mission is to make education free worldwide.",
  },
  {
    name: "Bruhatt Rao",
    role: "Co-founder",
    country: UNITED_STATES,
    photo: images.team.bhim,
    linkedin: "https://www.linkedin.com/in/bruhatt-rao/",
    bio: "I'm an incoming senior at California High and the founder of Holmes AI. My mission is to make education free and accessible worldwide.",
  },
  {
    name: "Samanyu Goyal",
    role: "Co-founder",
    country: UNITED_STATES,
    photo: images.team.samanyu,
    photoClass: "scale-[3] -translate-x-[50%] translate-y-[9%]",
    linkedin: "https://www.linkedin.com/in/samanyu-goyal/",
    bio: "Hey guys, I'm Samanyu Goyal. I'm the co-founder of Code With Purpose. What I plan to do with this organization is make the largest nonprofit in the world that helps everyone get access to high-quality CS education, specifically focused on how they can take advantage of the AI revolution.",
  },
];

/** Add and remove freely — the layout below centres whatever ends up on the
 *  final row, so no count needs the column classes retuned.
 *
 *  Every card opens a dialog whether or not it is filled in, so a member with
 *  no `bio` yet gets the "check back later" placeholder rather than a dead
 *  card. Every member requires a `country`; to finish someone's profile, add
 *  the optional fields they have approved for publication:
 *
 *    bio: "First person, a few sentences.",
 *    instagram: "https://www.instagram.com/<handle>/",
 *
 *  `instagram` renders as an icon beside LinkedIn in the dialog. Only add one
 *  once the member has said yes to it being public. */

const teamMembers: TeamMember[] = [
  {
    name: "Sanjay Vellore",
    role: "Director of Operations",
    country: UNITED_STATES,
    photo: images.team.sanjay,
    linkedin: "https://www.linkedin.com/in/sanjay-vellore-6247a63b1/",
    bio: 'Hi! I\'m Sanjay Vellore, Director of Operations at Code With Purpose. I oversee sponsorships, spearhead new initiatives, and ensure our day-to-day operations run smoothly. My goal is to help scale Code With Purpose into one of the top student-led non-profits worldwide. Believing in Chamath Palihapitiya\'s vision that AI is "the most important economic leveler of our lifetime," I\'m dedicated to empowering all of you to succeed along the way.',
  },
  {
    name: "Naman Jain",
    role: "Director of Outreach",
    country: UNITED_STATES,
    photo: images.team.naman,
    linkedin: "https://www.linkedin.com/in/naman-jain-9276593a5/",
    instagram: "https://www.instagram.com/def_notnaman/",
    bio: "Hello, I'm Naman Jain. I'm the Director of Outreach of Code With Purpose, and I enjoy helping and teaching kids to make them grow to their fullest.",
  },
  {
    name: "Om Anand Khuante",
    role: "Co-Director of Community",
    country: UNITED_STATES,
    photo: images.team.om,
    linkedin: "https://www.linkedin.com/in/om-anand-khaunte/",
    bio: "Hey! I'm a robotics and AI student researcher who enjoys building cool things, learning fast, and working with my friends.",
  },
  {
    name: "Darsh Pande",
    role: "Co-Director of Community",
    country: UNITED_STATES,
    photo: images.team.darsh,
    photoClass: "object-[50%_6%] scale-[1.3]",
    linkedin: "https://www.linkedin.com/in/darsh-pande-a73bb8421/",
    instagram: "https://www.instagram.com/darsh.04.dp/",
    bio: "Hello, my name is Darsh, and I have been coding and doing robotics projects for 6 years and would love to share the knowledge I've obtained on this journey with you all!",
  },
  {
    name: "Aakash Sanil",
    role: "Co-Social Media Lead",
    country: UNITED_STATES,
    photo: images.team.aakash,
    photoClass: "object-[50%_20%] scale-[1.2]",
    instagram: "https://www.instagram.com/sanilaakash/",
    bio: "Hi, my name is Aakash Sanil. I'm a Co-Social Media Lead at Code With Purpose. I joined Code With Purpose to help reach kids all throughout the world and help them. I mainly focus on making social media videos, spreading our message.",
  },
  {
    name: "Trey Lim",
    role: "Co-Social Media Lead & Member of Finance",
    country: UNITED_STATES,
    photo: images.team.trey,
    bio: "Hey, I'm Trey! I'm a finance bro that enjoys creating bonds with others, researching AI, and learning with friends.",
  },
  {
    name: "Aadi Naik",
    role: "Director of Workshops",
    country: UNITED_STATES,
    photo: images.team.aadi,
    photoClass: "object-[45%_48%] scale-[1.15]",
    instagram: "https://www.instagram.com/naik_aadi4/",
    bio: "Hey everyone! My name is Aadi Naik. I'm an instructor for Code With Purpose that focuses on med courses. I've been with Code With Purpose for around 6 months and it's definitely taught me many things, such as responsibility and time management. I'm deeply interested in the human body, and I wanted to become an instructor so that I could educate people on it.",
  },
  {
    name: "Hannah Mauro",
    role: "Social Media & Design",
    country: UNITED_STATES,
    photo: images.team.hannah,
    photoClass: "object-[50%_8%]",
    instagram: "https://www.instagram.com/hannah_gm.9045/",
    bio: "Hi! I assist with media at Code With Purpose. I'm a student researcher interested in neuroscience and abnormal/forensic psychiatry, and have worked with professors from BU and Harvard on research into Parkinson's Disease as well as behavioral economics and neuroscience more broadly. In the future I hope to pursue a career in forensic psychiatry. In my free time I enjoy hanging out with my friends, family, and dogs, playing the violin and guitar, playing volleyball, and dancing.",
  },
  {
    name: "Vibhav P",
    role: "Lead Developer",
    country: UNITED_STATES,
    photo: images.team.vibhav,
    linkedin: "https://www.linkedin.com/in/vibhav-p-387338262/",
    bio: "Hi! I'm Vibhav, a freelance app developer working with Microsoft Azure, natural language processing, and machine learning. At CodeWithPurpose, I lead development of our website and the tools that bring free coding education to students everywhere.",
  },
  {
    name: "Karthik Tummala",
    role: "Lead Instructor",
    country: UNITED_STATES,
    linkedin: "https://www.linkedin.com/in/karthik-tummala-6783233a4/",
    snapchat: "https://snapchat.com/t/0II9wX8h",
    tiktok: "https://www.tiktok.com/@ktummala88",
    bio: "I'm Karthik Tummala, Lead Instructor at Code With Purpose. For the past 4 years, I've turned code into real projects with results. I hope to spread my knowledge with Code With Purpose to kids who want to learn.",
  },
  {
    name: "Sirish Aytham",
    role: "Marketing",
    country: UNITED_STATES,
    photo: images.team.sirish,
    linkedin: "https://www.linkedin.com/in/sirish-aytham-bb74753a3/",
    bio: "Hey, I'm Sirish Aytham, Marketing Lead here at Code With Purpose, where I help create content and share opportunities with our community. I'm passionate about combining creativity and technology to encourage students to innovate, learn, and make a positive impact in their communities and the world.",
  },
  {
    name: "Vetrivel Jagath",
    role: "Instructor & Design",
    country: UNITED_STATES,
    photo: images.team.vetri,
    photoClass: "object-[48%_30%] scale-[1.75] -translate-y-[5%]",
    bio: "Hi, I'm Vetrivel Jagath, a rising freshman with a strong interest in math and medicine, and I'm really interested in helping kids learn.",
  },
  {
    name: "Nehha Ramesh",
    role: "Instructor & Marketing",
    country: UNITED_STATES,
    photo: images.team.nehha,
    photoClass: "object-[50%_42%] scale-[2.5]",
    instagram: "https://www.instagram.com/00_nehha/",
    bio: "Hi! I'm Nehha. At Code With Purpose, I support classes and contribute to marketing. I'm passionate about bioinformatics and data analysis, especially using data to solve real-world problems. I also lead music therapy sessions for infants and toddlers with Down syndrome. In my free time, I love playing badminton, playing the violin, and hanging out with friends and family.",
  },
  {
    name: "Manit Mishra",
    role: "India Chapter Lead",
    country: INDIA,
    photo: images.team.manit,
    linkedin: "https://www.linkedin.com/in/manit-mishra-39363a309/",
    instagram: "https://www.instagram.com/manit.polyy/",
    bio: "Hi! I'm Manit Mishra, Director of Code With Purpose India. I focus on leading our initiatives across India, building technical programs, and creating opportunities for students to learn by building real things. I'm passionate about systems, software, and the idea that students shouldn't have to wait for permission to start creating. My goal is to help grow Code With Purpose into a community where curiosity turns into real work, collaboration, and impact.",
  },
  {
    name: "Rachit Panchal",
    role: "Sponsorship Lead",
    country: UNITED_STATES,
    photo: images.team.rachit,
    linkedin: "https://www.linkedin.com/in/rachit-panchal-1800b4409/?isSelfProfile=true",
    instagram: "https://www.instagram.com/rachit_panchal10/?hl=en",
    bio: "Hey! I'm Rachit Panchal, Lead of Sponsorships at Code With Purpose. I'm into AI and computer science, entrepreneurship, and finance, and I'm VP of my school's Hacking & Coding Club, President of the Finance Club, and a founder of Dublin HacX. I joined CWP to help get sponsors on board so we can keep making coding education free for everyone.",
  },
  {
  name: "Nahom Taye",
  role: "Ethiopia Chapter Lead",
  country: ETHIOPIA,
  instagram: "https://www.instagram.com/itz_him_nt/",
  bio: "Hi! I'm Nahom Taye, a high school student from Ethiopia with a passion for computer science, robotics, and technology. I enjoy building practical projects using Python, C++, Arduino, and web technologies. I'm excited to contribute to Code With Purpose and help make technology education accessible to students around the world.",
},
];

const PANEL_TITLE = "home-title text-[clamp(1.9rem,4.6vw,3.9rem)] leading-[0.95] [overflow-wrap:anywhere]";
const team = [...founders, ...teamMembers];
const AVATARS_SHOWN = 6;

/** mission.md in the About hero: only facts the page already states below. */
const missionFile = {
  label: "mission.md",
  panel: (
    <>
      <p aria-hidden="true" className="hero-md-mark mb-4"># mission</p>
      <h2 className={PANEL_TITLE}>
        Make tech education <em>free</em>, everywhere
      </h2>
      <HeroLead>
        Free courses and workshops for students in 150+ countries, recognised by
        the U.S. House of Representatives.
      </HeroLead>
      <HeroActions>
        <a href="#mission" className="home-btn home-btn-fill">
          Read the letter <span aria-hidden="true">↓</span>
        </a>
        <Link href={DONATE_HREF} className="home-btn home-btn-outline">
          Support our mission
        </Link>
      </HeroActions>
    </>
  ),
};

/** team.md in the About hero: the roster count and a few faces, linking down to the cards. */
const teamFile = {
  label: "team.md",
  panel: (
    <>
      <p aria-hidden="true" className="hero-md-mark mb-4"># team</p>
      <h2 className={PANEL_TITLE}>
        Made by students, <em>for students</em>
      </h2>
      <HeroLead>
        Shreyan, Samanyu, Bruhatt, and {team.length - founders.length} more
        volunteers around the world.
      </HeroLead>
      <ul aria-label="Some of the team" className="mt-6 flex">
        {team
          .filter((member) => member.photo)
          .slice(0, AVATARS_SHOWN)
          .map((member) => (
            <li
              key={member.name}
              className="relative -ml-2 size-11 overflow-hidden rounded-full border-2 border-[var(--home-white)] bg-[var(--home-sand)] first:ml-0"
            >
              <Image
                src={member.photo ?? ""}
                alt={member.name}
                fill
                sizes="44px"
                className={`object-cover ${member.photoClass ?? ""}`}
              />
            </li>
          ))}
      </ul>
      <HeroActions>
        <a href="#team" className="home-btn home-btn-fill">
          Meet the team <span aria-hidden="true">↓</span>
        </a>
        <Link href={JOIN_HREF} className="home-btn home-btn-outline">
          Join Us
        </Link>
      </HeroActions>
    </>
  ),
};

export default function AboutPage() {
  return (
    <PageShell>
      <ReadmeHero
        render="workshop"
        accent="everyone"
        title="Free coding education for everyone"
        description="We are students who teach coding for free. We write lessons and run workshops for people learning to program for the first time."
        image={images.volunteerHelp}
        imageAlt="Volunteer helping a student at their laptop"
        files={[missionFile, teamFile]}
      >
        <Link href={COURSES_HREF} className="home-btn home-btn-fill">
          Free Courses
        </Link>
        <Link href={JOIN_HREF} className="home-btn home-btn-outline">
          Join Us
        </Link>
      </ReadmeHero>

      <PageSection id="mission" className="scroll-mt-12">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="home-label mb-4">
              <DecodeLabel text="01 / Recognition" />
            </p>
            <h2 className="home-serif text-[1.75rem] md:text-[2.5rem]">
              Recognised by the <em>U.S. House of Representatives</em>
            </h2>
            <p className="mt-4 text-[15px] leading-[1.6] text-[var(--home-ink-soft)] md:text-base">
              Representative Mark DeSaulnier recognised CodeWithPurpose for
              tremendous leadership and service to our community. We work every
              day to reach students in 150+ countries, from rural villages in
              India to classrooms in Nigeria.
            </p>
            {/* The quote brightens word by word as it scrolls up the page. */}
            <blockquote className="mt-6 border-l-2 border-[#397554] pl-4 text-lg italic text-[var(--home-ink)]">
              <ScrollReveal text="“Tremendous leadership and service to your community.”" />
            </blockquote>
            <p className="mt-2 text-sm text-[var(--home-ink-quiet)]">
              Representative Mark DeSaulnier · March 4, 2026
            </p>
            <a
              href={CONGRESS_LETTER_HREF}
              target="_blank"
              rel="noreferrer"
              className="home-arrow-link mt-6"
            >
              Read the letter <span className="home-arrow">→</span>
            </a>
          </Reveal>
          <Reveal delay={0.1}>
            <GlareHover className="home-card rounded-[20px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={images.congressLetter}
                alt="Letter from Representative Mark DeSaulnier recognizing CodeWithPurpose"
                loading="lazy"
                decoding="async"
                className="aspect-[1002/1304] w-full object-cover"
              />
            </GlareHover>
          </Reveal>
        </div>
      </PageSection>

      <PageSection id="team" className="scroll-mt-12 border-t-[0.5px] border-[var(--home-hairline)]">
        <p className="home-label mb-4">
          <DecodeLabel text="02 / Team" />
        </p>
        <h2 className="home-serif text-[1.75rem] md:text-[2.25rem]">Our <em>Team</em></h2>
        <p className="mt-3 max-w-2xl text-[var(--home-ink-soft)]">
          Made by students, for students. Shreyan, Samanyu, Bruhatt, and
          volunteers around the world building a more inclusive future.
        </p>
        {/* flex-wrap rather than a grid, so a partial final row centres itself.
            Widths are percentage-minus-gap-share: with gap-4 (1rem), four
            across means three 1rem gaps split four ways, hence 25% - 0.75rem.
            Nobody has to retune column counts when the roster changes size. */}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          {founders.map((member) => (
            <TeamCard
              key={member.name}
              member={member}
              avatar="w-16 text-base sm:w-20 sm:text-lg md:w-28 md:text-2xl"
              avatarSizes="(min-width: 768px) 192px, (min-width: 640px) 160px, 128px"
              width="w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.667rem)]"
            />
          ))}
        </div>

        <div className="mt-4 flex flex-wrap justify-center gap-4">
          {teamMembers.map((member) => (
            <TeamCard
              key={member.name}
              member={member}
              avatar="w-20 text-lg md:w-24 md:text-xl"
              avatarSizes="(min-width: 768px) 192px, 160px"
              width="w-[calc(50%-0.5rem)] md:w-[calc(25%-0.75rem)]"
            />
          ))}
        </div>

        {/* Sits below the grid rather than as a ninth card: eight members fill
            two rows exactly at every breakpoint, and a card here would orphan. */}
        <div className="home-card mt-4 flex flex-col items-center gap-4 rounded-xl p-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="font-medium">Want to see your face here?</p>
            <p className="mt-1 text-sm text-[var(--home-ink-soft)]">
              We&rsquo;re always looking for volunteers. Email us at{" "}
              <span className="whitespace-nowrap">{CONTACT_EMAIL}</span>{" "}
              and tell us what you&rsquo;d like to work on.
            </p>
          </div>
          <Magnet className="shrink-0">
            <a href={CONTACT_EMAIL_HREF} className="home-btn home-btn-moss">
              Join Us
            </a>
          </Magnet>
        </div>
      </PageSection>

      <PageSection className="bg-[var(--home-grey-450)]">
        <p className="home-label mb-4">
          <DecodeLabel text="03 / Video" />
        </p>
        <h2 className="home-serif text-[1.75rem] md:text-[2.25rem]">
          Watch <em>our story</em>
        </h2>
        <ScrollExpandVideo
          src={images.storyVideo}
          poster={images.heroStudent}
          posterAlt="A student smiling at his laptop during a CodeWithPurpose class"
          title="Watch our story"
          caption="How a few students started teaching code for free"
        />
        <div className="mt-10 md:mt-16">
          <PhotoGrid photos={images.gallery.slice(0, 6)} columns={3} />
        </div>
        <div className="mt-10 flex flex-wrap gap-2">
          <Magnet>
            <Link href={DONATE_HREF} className="home-btn home-btn-moss">
              Support Our Mission
            </Link>
          </Magnet>
        </div>
      </PageSection>
    </PageShell>
  );
}
