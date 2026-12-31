import type { ReactNode } from "react";
import Link from "next/link";
import { CwpLogo, DiscordIcon, GitHubIcon, InstagramIcon, XIcon } from "@/components/icons";
import { Marquee } from "@/components/FxLoop";
import { TerminalPrompt } from "@/components/home/CodeBits";
import { KodaPeek } from "@/components/koda/KodaPeek";
import { FooterNewsletter } from "@/components/newsletter/FooterNewsletter";
import {
  ABOUT_HREF,
  AI_RESOURCES_HREF,
  CHAPTERS_HREF,
  CONTACT_HREF,
  COURSES_HREF,
  DISCORD_HREF,
  DONATE_HREF,
  EVENTS_HREF,
  GITHUB_HREF,
  HOME_HREF,
  IMPACT_HREF,
  INSTAGRAM_HREF,
  JOIN_HREF,
  MEDIA_HREF,
  PLAYGROUND_HREF,
  PROJECTS_HREF,
  X_HREF,
} from "@/lib/links";

interface FooterLink {
  href: string;
  label: string;
}

const COLUMNS: readonly { title: string; links: readonly FooterLink[] }[] = [
  { title: "Learn", links: [{ href: COURSES_HREF, label: "Courses" }, { href: PROJECTS_HREF, label: "Projects" }] },
  {
    title: "Get involved",
    links: [
      { href: EVENTS_HREF, label: "Events" },
      { href: JOIN_HREF, label: "Volunteer" },
      { href: DONATE_HREF, label: "Donate" },
      { href: CONTACT_HREF, label: "Contact Us" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: AI_RESOURCES_HREF, label: "AI Resources" },
      { href: PLAYGROUND_HREF, label: "Code Playground" },
      { href: MEDIA_HREF, label: "Media" },
    ],
  },
  {
    title: "About",
    links: [
      { href: ABOUT_HREF, label: "Our Story" },
      { href: IMPACT_HREF, label: "Stories" },
      { href: CHAPTERS_HREF, label: "Chapters" },
      { href: "/#faq", label: "FAQ" },
    ],
  },
];

const SOCIALS: readonly { href: string; label: string; icon: ReactNode }[] = [
  { href: DISCORD_HREF, label: "Join us on Discord", icon: <DiscordIcon className="h-[18px] w-[18px]" /> },
  { href: INSTAGRAM_HREF, label: "Follow us on Instagram", icon: <InstagramIcon className="h-[18px] w-[18px]" /> },
  { href: X_HREF, label: "Follow us on X", icon: <XIcon className="h-[18px] w-[18px]" /> },
  { href: GITHUB_HREF, label: "CodeWithPurpose on GitHub", icon: <GitHubIcon className="h-[18px] w-[18px]" /> },
];

const MARQUEE_ROWS = ["learn(); build(); share(); "];

/** Night-green closing block: a marquee, a line about CWP, the newsletter, link columns and socials. */
export function SiteFooter() {
  return (
    <div className="relative mt-20">
      <KodaPeek clip="read" drift={140} className="left-[10%] [--koda-w:9rem] lg:[--koda-w:11rem] lg:[--koda-tuck:3.75rem]" />
      <footer id="contact" className="home-dark home-footer relative z-[1] scroll-mt-24 overflow-hidden">
        {/* Slides sideways and speeds up with the scroll (React Bits ScrollVelocity). */}
        <div className="border-y border-[var(--home-hairline)] py-5 text-[var(--home-leaf)]">
          <Marquee rows={MARQUEE_ROWS} className="home-title home-code-marquee px-3 text-[clamp(2.2rem,5vw,4rem)]" />
        </div>
        <div className="mx-auto grid w-full max-w-[85rem] gap-12 px-5 py-12 md:px-10 md:py-16 lg:grid-cols-12">
          <div className="relative lg:col-span-5">
            <TerminalPrompt command="whoami: students" className="absolute -top-1 right-0 hidden sm:inline-flex lg:right-6" />
            <a href={HOME_HREF} aria-label="CodeWithPurpose home" className="inline-block">
              <CwpLogo className="cwp-logo-lg" />
            </a>
            <p className="home-serif mt-6 text-[clamp(1.85rem,3vw,2.5rem)] leading-[1.08]">
              Built by students, <em>for students.</em>
            </p>
            <p className="mt-4 max-w-sm text-[0.95rem] text-[var(--home-ink-soft)]">
              A student-run nonprofit making tech education free and accessible for everyone, everywhere.
              Recognised by the U.S. House of Representatives.
            </p>
            <div className="mt-8 max-w-sm">
              <FooterNewsletter />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-6 lg:col-start-7">
            {COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className="home-label mb-4">{column.title}</h3>
                <ul className="space-y-2 text-[0.95rem]">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="home-footer-link-dark">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mx-auto w-full max-w-[85rem] px-5 md:px-10">
          <div className="home-rule flex flex-wrap items-center justify-between gap-4 py-6 text-[0.85rem] text-[var(--home-ink-quiet)]">
            <p>© 2026 CodeWithPurpose · Made by students, for students</p>
            <div className="flex items-center gap-2">
              {SOCIALS.map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="home-footer-social"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
