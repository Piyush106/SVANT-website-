import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SectionHead } from "@/components/ui/Aside";
import { Prose } from "@/components/ui/Prose";
import { CaseCard } from "@/components/ui/CaseCard";
import { LogoGrid, ProsePartnerList } from "@/components/ui/LogoTile";
import { HeroBanner } from "@/components/ui/HeroBanner";
import { CTABand } from "@/components/sections/CTABand";
import { FieldNotesBand } from "@/components/sections/FieldNotesBand";
import { caseStudyBySlug } from "@/data/cases";
import { partnersByCategory } from "@/data/partners";
import {
  caseCardThumbnails,
  corporateWorkshopStrip,
  ucmpCreative,
} from "@/data/photos";

export const metadata: Metadata = pageMetadata({
  title: "UCMP — UDDAN Corporate Mentorship Programme",
  description:
    "Five-step behavioural training, business process re-engineering, and psychometrics for corporate, PSU and government clients. Repeat partner with IICM (Coal India), EIL, TCIL, BHEL, India Post, India Glycols, Gallantt Ispat.",
  path: "/uddan/corporate",
});

const iicmCase = caseStudyBySlug("iicm-coal-india");
const gallanttCase = caseStudyBySlug("gallantt-ispat-2025");
const ippbCase = caseStudyBySlug("india-post-payments-bank");

export default function UCMPPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="UCMP · UDDAN for Corporate / PSU / Government"
        accent="maroon"
        title={
          <>
            Behaviour change for <em>operating institutions</em>.
          </>
        }
        subtitle="UCMP is the corporate, PSU and government turnkey of UDDAN. It is the original framework that has run at IICM (Coal India) annually since 2017, at TCIL as a 3-day Behavioural Management programme, at India Post (Quality Circle and Critical Thinking), and at Gallantt Ispat as a 2025 Leadership Workshop."
        meta={[
          { label: "Audience", value: "Corporate · PSU · Government" },
          { label: "PSU partners", value: "12+ (IICM, EIL, TCIL, BHEL, DMRC, India Post, CBSE, NIF…)" },
          {
            label: "Anchor partnership",
            value: "IICM Ranchi · 7-year recurring",
          },
        ]}
      />

      {/* UCMP brand creative */}
      <Section background="paper" rhythm="tight">
        <HeroBanner
          src={ucmpCreative.src}
          alt={ucmpCreative.alt}
          aspect="16/9"
          caption={ucmpCreative.caption}
          meta="Corporate / PSU programme · 2017-onward"
          priority
        />
      </Section>

      <Section>
        <div className="grid gap-14 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <div>
            <Eyebrow>What UCMP delivers</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              From <em>baseline diagnostic</em> to outcome audit.
            </SectionTitle>
          </div>
          <Prose lead>
            <p>
              UCMP runs the UDDAN method against the specific behavioural and
              process gaps of corporate, PSU and government institutions.
              Engagements range from 1-day leadership intensives (Gallantt
              Ispat, 2025) to 3-day behavioural management modules (TCIL) to
              7-day corporate training programmes (HOPE Bank, 2017) to
              multi-year recurring partnerships (IICM Ranchi, since 2017).
            </p>
            <p>
              The method blends Lean Six Sigma rigor, business-process
              re-engineering, psychometric diagnostics, and structured
              behavioural exercises. The founder is{" "}
              <strong>Lean Six Sigma Yellow Belt + White Belt</strong>{" "}
              certified, holds a{" "}
              <strong>World Bank Group Certificate</strong> in Public
              Procurement, and is a{" "}
              <strong>NIF-DST GoI certified consultant</strong>.
            </p>
            <p>
              Typical outcomes — measured 8-12 weeks post-engagement — sit in
              the 2-10% MoM improvement range across productivity, sales, and
              employee retention metrics, depending on the institution&rsquo;s
              baseline.
            </p>
          </Prose>
        </div>
      </Section>

      {/* Module list */}
      <Section background="paper-warm">
        <SectionHead>
          <div>
            <Eyebrow>UCMP modules</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              What can be commissioned.
            </SectionTitle>
          </div>
        </SectionHead>

        <ol className="mt-4 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {[
            { t: "Behavioural Management Training", b: "Typical: 3-day intensive. Reference: TCIL." },
            { t: "Project Management for Industry", b: "Recurring 3-day workshop. Reference: IICM Ranchi (Coal India), annual since 2017." },
            { t: "Leadership Workshop (1-day)", b: '"Managing Yourself" for mid-management. Reference: Gallantt Ispat, 2025.' },
            { t: "Critical Thinking Training", b: "1-day. Reference: India Post Regional Office, Gorakhpur." },
            { t: "Quality Circle Sessions", b: "1-day. Reference: India Post, IICM Ranchi." },
            { t: "Change Management Project", b: "Full-coverage engagement. Reference: India Post Payments Bank rollout, Gorakhpur." },
            { t: "Plant-floor Workshops", b: "On-site behavioural training. Reference: India Glycols Ltd, Gorakhpur." },
            { t: "7-day Corporate Training", b: "Full-week intensives for cohort onboarding. Reference: HOPE Bank, 2017." },
            { t: "Psychometric Diagnostics", b: "Baseline + 8-week re-test. Run for every UCMP engagement." },
          ].map((m, i) => (
            <li key={m.t} className="bg-paper p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
                Module {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-display text-[20px] font-normal text-ink">
                {m.t}
              </h3>
              <p className="mt-2 font-body text-[14px] leading-relaxed text-ink-soft">
                {m.b}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <SectionHead>
          <div>
            <Eyebrow>Anchor cases</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Three engagements that <em>recur</em>.
            </SectionTitle>
          </div>
        </SectionHead>

        <div className="mt-4 grid gap-6 md:grid-cols-3">
          {[iicmCase, gallanttCase, ippbCase]
            .filter((c): c is NonNullable<typeof c> => Boolean(c))
            .map((c) => {
              const thumb = caseCardThumbnails[c.slug];
              return (
                <CaseCard
                  key={c.slug}
                  study={c}
                  imageSrc={thumb?.src}
                  imageAlt={thumb?.alt}
                />
              );
            })}
        </div>
      </Section>

      <Section background="paper-warm">
        <SectionHead>
          <div>
            <Eyebrow>Partners</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Government & PSU.
            </SectionTitle>
          </div>
        </SectionHead>
        <LogoGrid partners={partnersByCategory("psu-govt")} />
        <ProsePartnerList partners={partnersByCategory("psu-govt")} className="mt-8" />
      </Section>

      <Section>
        <SectionHead>
          <div>
            <Eyebrow>Partners</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Corporate & Industry.
            </SectionTitle>
          </div>
        </SectionHead>
        <LogoGrid partners={partnersByCategory("corporate")} />
        <ProsePartnerList partners={partnersByCategory("corporate")} className="mt-8" />
      </Section>

      <FieldNotesBand
        photos={corporateWorkshopStrip}
        background="paper-warm"
        title={
          <>
            PSU and corporate sessions <em>in delivery</em>.
          </>
        }
        aside="Photographs from UCMP engagements — PSU training rooms, plant-floor workshops, behavioural-management sessions."
      />

      <CTABand
        eyebrow="Talk to us about a UCMP engagement"
        title={
          <>
            Diagnostic. Design. <em>Delivery</em>. Drill. Audit.
          </>
        }
        subtitle="HR, L&D, CSR and procurement leaders — tell us your specific behavioural gap and we will scope the engagement."
      />
    </main>
  );
}
