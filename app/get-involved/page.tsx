import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Aside, SectionHead } from "@/components/ui/Aside";
import { CTABand } from "@/components/sections/CTABand";

export const metadata: Metadata = pageMetadata({
  title: "Get Involved",
  description:
    "Three ways to support SVANT: as a CSR partner, as a volunteer, or as an individual contributor. Every conversation begins through our contact channels — no payment gateway on this site.",
  path: "/get-involved",
});

const ways = [
  {
    eyebrow: "CSR partnership",
    title: "As a CSR partner",
    body: "Navratna, multinational, and listed-corporate CSR leaders — partner with SVANT for measurable behavioural and educational outcomes across PSU, school and rural settings.",
    bullets: [
      "Vetted delivery partner since 2010",
      "Documented outcomes per engagement",
      "References available — IICM (Coal India), EIL, India Glycols, Gallantt Ispat",
    ],
    link: { label: "Open CSR overview", href: "/get-involved/csr" },
  },
  {
    eyebrow: "Volunteer",
    title: "As a volunteer",
    body: "Workshop assistants, content writers, field researchers, women's safety drives, organic farming, dairy fieldwork — multiple paths into the work.",
    bullets: [
      "Open across UP-East, Bihar, Rajasthan, Delhi-NCR",
      "Paid internships also available — see Careers",
      "Application reviewed by the SVANT team",
    ],
    link: { label: "Open volunteer page", href: "/get-involved/volunteer" },
  },
  {
    eyebrow: "Direct contribution",
    title: "As an individual contributor",
    body: "Direct contributions, in-kind support, equipment donations, professional services (legal, design, photography) — discussed individually so we can route the support to the right project.",
    bullets: [
      "No payment gateway — every contribution is conversation-led",
      "80G / 12A status: see /transparency for the current position",
      "Reach the trustees directly through the contact page",
    ],
    link: { label: "Reach the SVANT team", href: "/contact" },
  },
];

export default function GetInvolvedPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Engage with SVANT"
        title={
          <>
            Three ways to <em>walk with us</em>.
          </>
        }
        subtitle="CSR partnership, volunteering, or individual contribution — three distinct paths into the work. Every conversation begins through the contact page; there is no payment gateway on this site by design."
        meta={[
          { label: "CSR engagements since", value: "2010" },
          { label: "Volunteer regions", value: "8 states" },
          { label: "Tax-exempt status", value: "See /transparency" },
        ]}
      />

      <Section>
        <SectionHead>
          <div>
            <Eyebrow>The three paths</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Choose <em>where you stand</em>.
            </SectionTitle>
          </div>
          <Aside>
            Each path opens its own page — and each page ends at the same
            contact form, where the actual conversation begins.
          </Aside>
        </SectionHead>

        <div className="mt-4 grid gap-6 lg:grid-cols-3">
          {ways.map((w) => (
            <article
              key={w.title}
              className="flex h-full flex-col border border-line bg-paper p-8"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-terracotta">
                {w.eyebrow}
              </p>
              <h3 className="mt-4 font-display text-[28px] font-normal leading-tight text-ink">
                {w.title}
              </h3>
              <p className="mt-4 font-body text-[15px] leading-relaxed text-ink-soft">
                {w.body}
              </p>
              <ul className="mt-5 flex-1 list-none space-y-2 border-t border-line pt-4">
                {w.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-2 font-body text-[13px] text-ink-soft"
                  >
                    <span aria-hidden="true" className="text-terracotta">
                      —
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={w.link.href}
                className="mt-7 inline-flex items-center gap-2 self-start border-b border-ink pb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink transition-colors hover:border-terracotta hover:text-terracotta"
              >
                {w.link.label}
                <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </Section>

      <CTABand
        eyebrow="Or talk to us directly"
        title={
          <>
            Skip the categories. <em>Tell us what you have in mind</em>.
          </>
        }
        subtitle="If you're not sure which path fits — describe your intent, your context, and your timeline. We will route the conversation."
      />
    </main>
  );
}
