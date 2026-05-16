import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Aside, SectionHead } from "@/components/ui/Aside";
import { Prose } from "@/components/ui/Prose";
import { CaseCard } from "@/components/ui/CaseCard";
import { ImpactBand } from "@/components/sections/ImpactBand";
import { CTABand } from "@/components/sections/CTABand";
import { HeroBanner } from "@/components/ui/HeroBanner";
import { PhotoGallery } from "@/components/ui/PhotoGallery";
import { caseStudies } from "@/data/cases";
import { homepageImpactStats, impactPageAdditional } from "@/data/impact";
import { uddanCreative, uddanWorkshopGallery } from "@/data/photos";
import Link from "next/link";

export const metadata: Metadata = pageMetadata({
  title: "UDDAN — Change Management For All",
  description:
    "India's first customised Change Management programme — for schools, colleges, corporates, government and civic society. 22,000+ trained since December 2016. Audited methodology, CBSE-coordinated, NIF-DST-certified.",
  path: "/uddan",
});

const programmes = [
  {
    code: "USBP",
    name: "School Booster Package",
    audience: "For Schools",
    description:
      "Teacher training under NEP 2020, psychometric testing for Class 9-11, classroom management, student career counselling.",
    href: "/uddan/schools",
    facts: "21+ schools · CBSE & ICSE · State boards",
  },
  {
    code: "USDP",
    name: "Skill Development Programme",
    audience: "For Colleges",
    description:
      "UPCAT career assessment, incubation, MDPs, paid internships, placement support — designed for TPOs and deans.",
    href: "/uddan/colleges",
    facts: "12+ colleges · IIT Madras · DU · Poornima",
  },
  {
    code: "UCMP",
    name: "Corporate Mentorship Programme",
    audience: "For Corporate & PSU",
    description:
      "Five-step behavioural training, business process re-engineering, psychometrics. Repeat partner with IICM (Coal India), EIL, TCIL.",
    href: "/uddan/corporate",
    facts: "12+ PSUs · 7+ corporate · Multi-year",
  },
  {
    code: "UPCAT",
    name: "Personality-Based Career Assessment",
    audience: "For Parents & Students",
    description:
      "Twenty-minute personality test mapping students 9-12 to 300+ career options. Counselling by Ph.D. IIT-Kanpur psychologist.",
    href: "/uddan/upcat",
    facts: "Class 9-12 · 300+ options · 20-minute test",
  },
];

export default function UddanPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Project UDDAN · Flagship"
        accent="maroon"
        title={
          <>
            India&rsquo;s 1st customised programme on{" "}
            <em>Change Management For All</em>.
          </>
        }
        subtitle="UDDAN was launched in December 2016 from Gorakhpur. Since then, it has trained 22,000+ participants across schools, colleges, PSUs, corporate and government — by combining spiritual, management and technical methods into a single audited framework."
        meta={[
          { label: "Launched", value: "December 2016 · Gorakhpur, UP-East" },
          { label: "Cumulative trained", value: "22,000+" },
          { label: "Documented workshops", value: "90+" },
          { label: "Government partners", value: "12+" },
        ]}
      />

      {/* UDDAN brand creative */}
      <Section background="paper" rhythm="tight">
        <HeroBanner
          src={uddanCreative.src}
          alt={uddanCreative.alt}
          aspect="16/9"
          caption={uddanCreative.caption}
          meta="Project creative · 2017-onward"
          priority
        />
      </Section>

      {/* What UDDAN is */}
      <Section>
        <div className="grid gap-14 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <div>
            <Eyebrow>What is UDDAN?</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              A behaviour-change programme that <em>compounds</em>.
            </SectionTitle>
          </div>
          <Prose lead>
            <p>
              UDDAN — &ldquo;Change Management For All&rdquo; — is a five-step,
              audited methodology delivered as four turnkey packages tailored to
              the institution being served. Each engagement starts with a
              psychometric baseline, moves through facilitated workshops, ships
              behavioural exercises into daily practice, and audits the
              productivity, retention and morale curve over the following
              months.
            </p>
            <p>
              The methodology was refined across recurring engagements with
              IICM (Coal India), Engineers India Limited, TCIL, India Post,
              India Post Payments Bank, BHEL Noida, India Glycols, Army Public
              School Gorakhpur, Delhi Public School Bokaro, Bhaskaracharya
              College (DU), and dozens of other partners — listed in full on
              the <Link href="/clients">clients page</Link>.
            </p>
            <p>
              UDDAN is recognised by <strong>CBSE Head Office, Delhi</strong>{" "}
              (coordination on the Psychometric Test for Critical Thinking), is{" "}
              <strong>recommended by the UP and Delhi Governments</strong> for
              schools and colleges in both states, and the founder is a{" "}
              <strong>certified consultant of the National Innovation Foundation</strong>
              , Department of Science &amp; Technology, Government of India.
            </p>
          </Prose>
        </div>
      </Section>

      {/* Four sub-programmes */}
      <Section background="paper-warm">
        <SectionHead>
          <div>
            <Eyebrow>UDDAN · Four sub-programmes</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              One method. <em>Four audiences</em>.
            </SectionTitle>
          </div>
          <Aside>
            Each sub-programme runs the same five-step method, calibrated for
            the institution&rsquo;s constraints and rhythm.
          </Aside>
        </SectionHead>

        <div className="mt-4 grid gap-6 md:grid-cols-2">
          {programmes.map((p) => (
            <Link
              key={p.code}
              href={p.href}
              className="group flex h-full flex-col border border-line bg-paper p-8 transition-all duration-500 ease-editorial hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(26,24,20,0.18)]"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-terracotta">
                {p.audience}
              </p>
              <h3 className="mt-3 font-display text-[40px] font-light leading-none tracking-tight text-maroon">
                {p.code}
              </h3>
              <p className="mt-2 font-display text-[18px] italic text-ink-soft">
                {p.name}
              </p>
              <p className="mt-5 flex-1 font-body text-[15px] leading-relaxed text-ink-soft">
                {p.description}
              </p>
              <p className="mt-5 border-t border-line pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
                {p.facts}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 self-start border-b border-ink pb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink">
                Open {p.code}
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* The five-step method (described generally — specifics are commercial-confidential) */}
      <Section>
        <SectionHead>
          <div>
            <Eyebrow>The five-step UDDAN method</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              From baseline to <em>audited outcome</em>.
            </SectionTitle>
          </div>
          <Aside>
            Each engagement follows the same five-step arc; specific session
            content varies by institution.
          </Aside>
        </SectionHead>

        <ol className="mt-4 grid gap-px border border-line bg-line lg:grid-cols-5 md:grid-cols-3 sm:grid-cols-2">
          {[
            {
              title: "Diagnostic",
              body: "Psychometric baseline + leadership interviews + sample-cohort audit.",
            },
            {
              title: "Design",
              body: "Custom curriculum mapped to the institution's specific behavioural gap.",
            },
            {
              title: "Delivery",
              body: "Multi-day workshops blending technical, management and contemplative methods.",
            },
            {
              title: "Drill",
              body: "Behavioural exercises shipped into daily routines for 4-8 weeks.",
            },
            {
              title: "Audit",
              body: "Outcome review on productivity, retention, morale, exam outcomes.",
            },
          ].map((step, i) => (
            <li key={step.title} className="bg-paper p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-terracotta">
                Step {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-display text-[22px] font-normal text-ink">
                {step.title}
              </h3>
              <p className="mt-3 font-body text-[14px] leading-relaxed text-ink-soft">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Workshop gallery */}
      <Section background="paper-warm">
        <div className="mb-10">
          <p className="font-mono text-eyebrow uppercase text-maroon">
            <span className="mr-3 inline-block h-px w-8 align-middle bg-maroon" />
            From the workshop floor
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-display-md font-light leading-[1.05] tracking-tight text-ink [&_em]:font-normal [&_em]:italic [&_em]:text-maroon">
            Eight photographs. <em>Eight engagements</em>.
          </h2>
        </div>
        <PhotoGallery photos={uddanWorkshopGallery} />
      </Section>

      {/* Impact specific to UDDAN */}
      <ImpactBand
        stats={[...homepageImpactStats.slice(0, 4), ...impactPageAdditional.slice(0, 4)]}
        eyebrow="UDDAN · By the numbers"
        title={
          <>
            Nine years. <em>Twenty-two thousand</em> participants.
          </>
        }
      />

      {/* Featured case studies */}
      <Section>
        <SectionHead>
          <div>
            <Eyebrow>Selected case files</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              How UDDAN <em>shows up in the field</em>.
            </SectionTitle>
          </div>
          <Aside>
            Six anchor case studies across PSU, school, college, industry,
            government and rural settings.
          </Aside>
        </SectionHead>

        <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((c) => (
            <CaseCard key={c.slug} study={c} />
          ))}
        </div>
      </Section>

      <CTABand
        eyebrow="Bring UDDAN to your institution"
        title={
          <>
            From <em>diagnostic to drill</em> — in five steps.
          </>
        }
        subtitle="Schools · colleges · PSUs · corporates · government · NGOs. Tell us your institution's specific behavioural gap, and we will design the engagement."
      />
    </main>
  );
}
