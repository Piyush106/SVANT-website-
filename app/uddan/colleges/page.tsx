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
  collegesWorkshopStrip,
  usdpCreative,
} from "@/data/photos";

export const metadata: Metadata = pageMetadata({
  title: "USDP — UDDAN Skill Development Programme",
  description:
    "Five-step turnkey programme for colleges and universities — UPCAT career assessment, incubation, MDPs, paid internships, placement support. Engagements with IIT Madras, BCAS (DU), Poornima, MOP Vaishnav, ITM Gorakhpur.",
  path: "/uddan/colleges",
});

const bcasCase = caseStudyBySlug("bhaskaracharya-college-du");
const colleges = partnersByCategory("college");

export default function USDPPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="USDP · UDDAN for Colleges"
        accent="maroon"
        title={
          <>
            For TPOs and Deans — placements, internships, <em>career direction</em>.
          </>
        }
        subtitle="USDP is the colleges-only turnkey of UDDAN. It runs the UDDAN method against the placement-and-career-readiness gap that most Indian colleges face — combining UPCAT career assessment with internship/placement scaffolding."
        meta={[
          { label: "Audience", value: "Colleges · Universities · TPOs" },
          { label: "Colleges engaged", value: "12+" },
          {
            label: "Anchor partners",
            value: "IIT Madras · BCAS (DU) · Poornima · MOP Vaishnav",
          },
        ]}
      />

      {/* USDP brand creative */}
      <Section background="paper" rhythm="tight">
        <HeroBanner
          src={usdpCreative.src}
          alt={usdpCreative.alt}
          aspect="16/9"
          caption={usdpCreative.caption}
          meta="College programme · 2017-onward"
          priority
        />
      </Section>

      <Section>
        <div className="grid gap-14 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <div>
            <Eyebrow>What USDP includes</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              From <em>career counselling</em> to placement audit.
            </SectionTitle>
          </div>
          <Prose lead>
            <p>
              USDP runs across three semesters by default and can be compressed
              for short engagements. The base modules are: UPCAT career
              assessment for every student in the engaged cohort; MDPs for
              faculty and TPO teams; entrepreneurial skill workshops; paid
              internship pipelines; and on-campus placement support — calibrated
              for the college&rsquo;s sector and student profile.
            </p>
            <p>
              Recent engagements include the Women Empowerment Workshop and the
              follow-up Women Development Cell webinar at Bhaskaracharya College
              of Applied Sciences, University of Delhi; the Electricity
              Generation through Waste Management programme at Poornima
              University Jaipur; and the Change Management for Pharma Industry
              workshop at Pharmacy College, Azamgarh.
            </p>
            <p>
              Internship pipelines through USDP have placed students into
              high-profile roles — including a B.Tech Aerospace intern from IIT
              Madras and a Class XI Tesla Coil project student who went on to
              California University.
            </p>
          </Prose>
        </div>
      </Section>

      {/* Modules */}
      <Section background="paper-warm">
        <SectionHead>
          <div>
            <Eyebrow>USDP modules</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              What we ship into a campus.
            </SectionTitle>
          </div>
        </SectionHead>

        <div className="mt-4 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {[
            { t: "UPCAT Career Assessment", b: "Cohort-wide. 20 minutes per student. 300+ career options mapped." },
            { t: "MDPs for Faculty", b: "Management Development Programmes for senior faculty and TPO teams." },
            { t: "Paid Internships", b: "Curated pipeline to PSU, corporate and start-up partners." },
            { t: "Women Empowerment", b: "Standalone or as part of a college's Women Development Cell." },
            { t: "Sector-specific Workshops", b: "Pharma, energy, waste management — calibrated for the college's sector." },
            { t: "Entrepreneurial Skills", b: "Coverage from idea to incubation; founder is a Business Blasters coach." },
          ].map((m) => (
            <div key={m.t} className="bg-paper p-7">
              <h3 className="font-display text-[20px] font-normal text-ink">
                {m.t}
              </h3>
              <p className="mt-2 font-body text-[14px] leading-relaxed text-ink-soft">
                {m.b}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {bcasCase && (
        <Section>
          <SectionHead>
            <div>
              <Eyebrow>Anchor case</Eyebrow>
              <SectionTitle size="md" className="mt-3">
                Bhaskaracharya College — <em>Delhi University</em>.
              </SectionTitle>
            </div>
          </SectionHead>

          <div className="mt-4 grid gap-12 md:grid-cols-[1fr_1.5fr]">
            <CaseCard
              study={bcasCase}
              imageSrc={caseCardThumbnails[bcasCase.slug]?.src}
              imageAlt={caseCardThumbnails[bcasCase.slug]?.alt}
            />
            <Prose lead>
              <p>
                The engagement began with a one-day Women Empowerment Workshop
                with the Women Development Cell at BCAS Dwarka. The college
                subsequently invited SVANT back for a webinar series on
                post-pandemic career opportunities for women.
              </p>
              <p>
                USDP&rsquo;s strength is sequencing — engagements typically open
                with one high-trust event and then expand into structured
                multi-month programmes when the institution sees the format
                works.
              </p>
            </Prose>
          </div>
        </Section>
      )}

      <Section background="paper-warm">
        <SectionHead>
          <div>
            <Eyebrow>Colleges we have worked with</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Twelve institutions. <em>Five disciplines</em>.
            </SectionTitle>
          </div>
        </SectionHead>

        <LogoGrid partners={colleges} />
        <ProsePartnerList partners={colleges} className="mt-8" />
      </Section>

      <FieldNotesBand
        photos={collegesWorkshopStrip}
        title={
          <>
            College sessions <em>in delivery</em>.
          </>
        }
        aside="Photographs from USDP engagements — career counselling, women empowerment workshops, sector-specific cohort exercises."
      />

      <CTABand
        eyebrow="Bring USDP to your campus"
        title={
          <>
            One semester. <em>Documented outcomes</em>.
          </>
        }
        subtitle="Talk to us about placement readiness, TPO capability, or a sector-specific workshop for your cohort."
      />
    </main>
  );
}
