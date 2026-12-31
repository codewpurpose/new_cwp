import type { Metadata } from "next";
import { DecodeLabel } from "@/components/Fx";
import { FaqSection } from "@/components/FaqSection";
import { PageSection } from "@/components/PageHero";
import { MailHero } from "@/components/heroes/DocHeroes";
import { PageShell } from "@/components/PageShell";
import { Reveal } from "@/components/Reveal";
import { CopyEmailButton } from "./CopyEmailButton";
import { CONTACT_EMAIL, CONTACT_EMAIL_HREF } from "@/lib/links";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the CodeWithPurpose team.",
  alternates: { canonical: "/contact/" },
  openGraph: {
    title: "Contact | CodeWithPurpose",
    description: "Get in touch with the CodeWithPurpose team.",
    url: "/contact/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | CodeWithPurpose",
    description: "Get in touch with the CodeWithPurpose team.",
  },
};

export default function ContactPage() {
  return (
    <PageShell>
      <MailHero
        stamp="letter"
        accent="the team"
        label="Contact"
        title="Contact the team"
        description="Questions about courses, volunteering, partnerships, or donations? Email the student team."
      />

      <PageSection>
        <Reveal>
          <div
            className="home-card mx-auto max-w-2xl rounded-[20px] p-8 text-center md:p-12"
          >
            <p className="home-label mb-4">
              <DecodeLabel text="Email" />
            </p>
            <h2 className="home-serif text-[1.625rem] md:text-[2rem]">
              Email us <em>anything</em>
            </h2>
            <a
              href={CONTACT_EMAIL_HREF}
              className="home-mono mt-4 inline-block break-all text-lg text-[#397554] underline-offset-4 hover:underline md:text-2xl"
            >
              {CONTACT_EMAIL}
            </a>
            <div className="mt-4 flex justify-center">
              <CopyEmailButton email={CONTACT_EMAIL} />
            </div>
            <p className="mx-auto mt-4 max-w-md text-[15px] leading-[1.6] text-[var(--home-ink-soft)]">
              Questions, suggestions, or partnership ideas are welcome. A member
              of the team will read your message.
            </p>
          </div>
        </Reveal>
      </PageSection>

      <div className="pb-12 md:pb-20">
        <FaqSection label="Questions" />
      </div>
    </PageShell>
  );
}
