import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SectionHead } from "@/components/ui/Aside";
import { Prose } from "@/components/ui/Prose";
import { Button } from "@/components/ui/Button";
import { CaseCard } from "@/components/ui/CaseCard";
import { HeroBanner } from "@/components/ui/HeroBanner";
import { CTABand } from "@/components/sections/CTABand";
import { FieldNotesBand } from "@/components/sections/FieldNotesBand";
import { caseStudyBySlug } from "@/data/cases";
import {
  caseCardThumbnails,
  pageHeroImages,
  utthanHealthcareStrip,
} from "@/data/photos";

export const metadata: Metadata = pageMetadata({
  title: "UTTHAN — Women Empowerment & Health",
  description:
    "Awareness workshops, healthcare camps, women's self-help groups, cancer support, ayurvedic medicine awareness, and self-defence drives. Includes the LADO rural self-employment initiative.",
  path: "/utthan",
});

const ladoCase = caseStudyBySlug("lado-rural-women");
const bcasCase = caseStudyBySlug("bhaskaracharya-college-du");

const activityBlocks = [
  {
    title: "Cancer Awareness & Treatment Support",
    body: "Camps and clinical-referral support with a focus on breast cancer and orthopaedic cancer. Backed by R&D collaborations with Dr. R.B. Dubey on rice bran oil's preventive role.",
  },
  {
    title: "Women's Safety & Self-Defence",
    body: "Self-defence drills, women's safety awareness sessions, and follow-up advocacy work alongside community partners.",
  },
  {
    title: "Self-Help Groups (Rural & Urban)",
    body: "SHG formation, financial-literacy modules, and pipeline to micro-entrepreneurship under the LADO sub-initiative.",
  },
  {
    title: "Healthcare Camps",
    body: "Diagnostic camps in partnership with regional hospitals — referenced in the SVANT outreach photography from RS Hospital, Dullahpur.",
  },
  {
    title: "Ayurvedic Awareness",
    body: "Workshops on safe, traditional medicine practices — bridging the gap between rural knowledge and clinical care.",
  },
  {
    title: "Psychological Counselling",
    body: 'Confidential 1:1 counselling under the "Ask the Expert Psychologists" programme, with the UDDAN Ph.D. IIT-Kanpur psychologist on the panel.',
  },
];

export default function UtthanPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Project UTTHAN"
        accent="dusk"
        title={
          <>
            Women&rsquo;s lives — <em>materially</em> better.
          </>
        }
        subtitle="UTTHAN runs the Trust's women-empowerment and health-management work — combining awareness, healthcare camps, women's safety drives, self-help groups, ayurvedic awareness, and the LADO rural self-employment initiative."
        meta={[
          { label: "Focus areas", value: "Women · Health · SHGs · Rural" },
          { label: "Sub-initiative", value: "लाडो · LADO" },
          { label: "Anchor cases", value: "BCAS Delhi University · Gurjar Society 2018" },
        ]}
      />

      {/* UTTHAN hero */}
      <Section background="paper" rhythm="tight">
        <HeroBanner
          src={pageHeroImages.utthan}
          alt="UTTHAN · Women Empowerment and Health Management"
          aspect="21/9"
          caption="UTTHAN · women + health"
          meta="6 activity streams · UP-East, Bihar, Rajasthan"
          priority
        />
      </Section>

      <Section>
        <div className="grid gap-14 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <div>
            <Eyebrow>What UTTHAN does</Eyebrow>
            <SectionTitle size="md" className="mt-3" accent="dusk">
              Six activity streams. <em>One audience</em>.
            </SectionTitle>
          </div>
          <Prose lead>
            <p>
              UTTHAN is the women-and-health half of SVANT&rsquo;s mission. It
              runs across six activity streams — awareness, healthcare,
              self-defence, self-help groups, ayurvedic medicine, and
              psychological counselling — and is anchored by the LADO rural
              self-employment initiative.
            </p>
            <p>
              The work is embedded across the Trust&rsquo;s eight-state
              footprint and frequently routes through SVANT&rsquo;s existing
              school and college partners — for instance, the Women Empowerment
              Workshop at Bhaskaracharya College (DU) led directly to a Women
              Development Cell webinar series the following year.
            </p>
            <p>
              UTTHAN is the home for SVANT&rsquo;s research collaborations
              with Dr. R.B. Dubey on rice bran oil&rsquo;s preventive role
              against cancer and on arsenic contamination in water — published
              papers and conference presentations dating back to 2017.
            </p>
          </Prose>
        </div>
      </Section>

      {/* Activity streams */}
      <Section background="paper-warm">
        <SectionHead>
          <div>
            <Eyebrow>UTTHAN activity streams</Eyebrow>
            <SectionTitle size="md" className="mt-3" accent="dusk">
              How the work <em>shows up</em>.
            </SectionTitle>
          </div>
        </SectionHead>

        <div className="mt-4 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {activityBlocks.map((b) => (
            <div key={b.title} className="bg-paper p-7">
              <h3 className="font-display text-[20px] font-normal text-ink">
                {b.title}
              </h3>
              <p className="mt-3 font-body text-[14px] leading-relaxed text-ink-soft">
                {b.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* LADO Spotlight */}
      <Section>
        <div className="grid gap-12 md:grid-cols-[1fr_1.5fr] md:gap-20">
          <div>
            <Eyebrow>UTTHAN sub-initiative</Eyebrow>
            <SectionTitle size="md" className="mt-3" accent="dusk">
              <em>लाडो</em> — Rural Women Self-Employment.
            </SectionTitle>
            <div className="mt-6">
              <Button href="/utthan/lado" withArrow>
                Open LADO
              </Button>
            </div>
          </div>
          <Prose lead>
            <p>
              <em>लाडो (LADO)</em> is UTTHAN&rsquo;s rural-self-employment
              programme. It runs across UP-East, Bihar and Rajasthan — forming
              SHGs, training rural women in micro-entrepreneurship, and seeding
              market access for their products and services.
            </p>
            <p>
              The anchor LADO case is the 2018 Gurjar Society Community Marriage
              Programme in Rajasthan, where 36 couples were married in a
              community-led ceremony with women-led economic groundwork.
            </p>
          </Prose>
        </div>
      </Section>

      {/* Case studies */}
      <Section background="paper-warm">
        <SectionHead>
          <div>
            <Eyebrow>UTTHAN case files</Eyebrow>
            <SectionTitle size="md" className="mt-3" accent="dusk">
              Two engagements, <em>two contexts</em>.
            </SectionTitle>
          </div>
        </SectionHead>

        <div className="mt-4 grid gap-6 md:grid-cols-2">
          {[bcasCase, ladoCase]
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

      <FieldNotesBand
        photos={utthanHealthcareStrip}
        eyebrow="UTTHAN · in the field"
        title={
          <>
            Healthcare camps, community workshops, <em>field sessions</em>.
          </>
        }
        aside="From RS Hospital Dullahpur to community workshops across UP-East — photographs from the UTTHAN field network."
      />

      <CTABand
        eyebrow="Partner with UTTHAN"
        title={
          <>
            CSR. Healthcare. <em>Rural livelihoods</em>.
          </>
        }
        subtitle="Tell us your CSR focus area, your hospital network, or your district — and we will design the engagement."
      />
    </main>
  );
}
