import type { ReactNode } from "react";
import { DiscordIcon, GitHubIcon, InstagramIcon, XIcon } from "@/components/icons";
import { DISCORD_HREF, GITHUB_HREF, INSTAGRAM_HREF, X_HREF } from "@/lib/links";

interface Social {
  readonly href: string;
  /** Short name shown next to the icon. */
  readonly name: string;
  /** Full accessible name for icon-only links. */
  readonly label: string;
  readonly icon: (className: string) => ReactNode;
}

export const SOCIALS: readonly Social[] = [
  { href: DISCORD_HREF, name: "Discord", label: "Join us on Discord", icon: (className) => <DiscordIcon className={className} /> },
  { href: INSTAGRAM_HREF, name: "Instagram", label: "Follow us on Instagram", icon: (className) => <InstagramIcon className={className} /> },
  { href: X_HREF, name: "X", label: "Follow us on X", icon: (className) => <XIcon className={className} /> },
  { href: GITHUB_HREF, name: "GitHub", label: "CodeWithPurpose on GitHub", icon: (className) => <GitHubIcon className={className} /> },
];

/** Round icon-only links, for tight spots like the header. */
export function SocialIcons({ only, className = "" }: { readonly only?: readonly string[]; readonly className?: string }) {
  const socials = only ? SOCIALS.filter((social) => only.includes(social.name)) : SOCIALS;
  return (
    <ul aria-label="CodeWithPurpose on social media" className={`flex items-center gap-1.5 ${className}`}>
      {socials.map((social) => (
        <li key={social.href}>
          <a href={social.href} target="_blank" rel="noreferrer" aria-label={social.label} title={social.label} className="home-social-icon">
            {social.icon("size-[18px]")}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Labelled pill links ("Discord", "Instagram" …), for places with room to say what they are. */
export function SocialPills({ className = "" }: { readonly className?: string }) {
  return (
    <ul aria-label="CodeWithPurpose on social media" className={`flex flex-wrap gap-2 ${className}`}>
      {SOCIALS.map((social) => (
        <li key={social.href}>
          <a href={social.href} target="_blank" rel="noreferrer" aria-label={social.label} className="home-social-pill">
            {social.icon("size-4")}
            {social.name}
          </a>
        </li>
      ))}
    </ul>
  );
}
