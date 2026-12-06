"use client";

import { Accordion } from "@base-ui/react/accordion";
import { DecodeLabel, Shine } from "@/components/Fx";
import { CONTACT_HREF } from "@/lib/links";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqJsonLd } from "@/lib/seo";

interface Faq {
  question: string;
  answer: string;
}

const faqs: Faq[] = [
  {
    question: "Is CodeWithPurpose really free?",
    answer:
      "Yes. Our courses, workshops, and learning resources are free.",
  },
  {
    question: "Who runs CodeWithPurpose?",
    answer:
      "Students run CodeWithPurpose. Hack Club is our fiscal sponsor.",
  },
  {
    question: "How do I start learning?",
    answer:
      "Open Courses and choose a beginner track. Create a free account to read our interactive lessons and sync your progress, or choose a free Udemy course if you prefer video lessons.",
  },
  {
    question: "How can I volunteer or join the team?",
    answer:
      "Register your interest on our Join Us page. Volunteers can teach, mentor, or help organise workshops.",
  },
  {
    question: "Where do donations go?",
    answer:
      "Donations support workshops, new lessons, and outreach.",
  },
  {
    question: "How is CodeWithPurpose recognised?",
    answer:
      "We're recognised by the U.S. House of Representatives for tremendous leadership and service to our community. Representative Mark DeSaulnier formally recognised our work in March 2026.",
  },
];

function FaqItem({ faq }: { faq: Faq }) {
  return (
    <Accordion.Item value={faq.question} className="home-rule">
      <Accordion.Header className="m-0">
        <Accordion.Trigger className="home-row-link group flex w-full cursor-pointer items-center justify-between gap-3 py-5 text-left sm:gap-4 md:py-7">
          <span className="home-row-text home-serif text-xl leading-[1.2] md:text-[1.625rem]">
            {faq.question}
          </span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            stroke="var(--home-ink-quiet)"
            strokeWidth="1.5"
            strokeLinecap="round"
            aria-hidden="true"
            className="shrink-0 transition-transform duration-200 motion-reduce:transition-none group-data-[panel-open]:rotate-45"
          >
            <path d="M7 1v12M1 7h12" />
          </svg>
        </Accordion.Trigger>
      </Accordion.Header>
      <Accordion.Panel className="faq-panel">
        <div className="overflow-hidden">
          <p className="max-w-[40rem] pb-6 text-[15px] leading-[1.6] text-[var(--home-ink-soft)] md:pb-8 md:text-base">
            {faq.answer}
          </p>
        </div>
      </Accordion.Panel>
    </Accordion.Item>
  );
}

export function FaqSection({ label = "06 / Questions" }: { label?: string }) {
  return (
    <div id="faq" className="scroll-mt-24">
      <JsonLd data={faqJsonLd(faqs)} />
      <section>
        <div className="mx-auto w-full max-w-[85rem] px-5 md:px-10">
          <p className="home-label justify-center">
            <DecodeLabel text={label} />
          </p>
          <h2 className="home-serif mx-auto mt-4 max-w-3xl text-center text-[2rem] leading-[1.04] md:text-[3rem]">
            What students and families <em>usually ask</em>
          </h2>
          <p className="mt-3 text-center text-[15px] leading-snug text-[var(--home-ink-soft)]">
            {"Still have a question? "}
            <a
              href={CONTACT_HREF}
              className="text-[#397554] underline-offset-2 hover:underline"
            >
              Contact us
            </a>
            .
          </p>
          <Accordion.Root multiple className="mx-auto mt-10 flex max-w-[51rem] flex-col border-b border-dashed border-[var(--home-hairline-strong)]">
            {faqs.map((faq) => <FaqItem key={faq.question} faq={faq} />)}
          </Accordion.Root>
          <div className="mx-auto mt-12 max-w-[51rem] rounded-xl bg-[var(--home-sand)] px-5 py-8 sm:px-8 md:px-12 md:py-12">
            <p className="home-label">
              <Shine text="Why we keep it free" />
            </p>
            <blockquote className="home-serif mt-5 text-xl leading-[1.4] md:text-[1.6rem]">
              &ldquo;Every dollar helps us build a more inclusive future where code
              is a tool for good. Whether it&apos;s $5 or $500, you&apos;re helping a
              student start learning today.&rdquo;
            </blockquote>
            <p className="mt-4 text-sm text-[var(--home-ink-quiet)]">
              Shreyan, Samanyu &amp; Bruhatt
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
