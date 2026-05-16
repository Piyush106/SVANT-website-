import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Aside, SectionHead } from "@/components/ui/Aside";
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
  schoolsWorkshopStrip,
  teachersPsychometricCreative,
  usbpCreative,
} from "@/data/photos";

export const metadata: Metadata = pageMetadata({
  title: "USBP — UDDAN School Booster Package",
  description:
    "Five-step turnkey programme for schools: teacher training under NEP 2020, psychometric assessments, classroom management, student career counselling. 21+ schools across CBSE, ICSE and State boards.",
  path: "/uddan/schools",
});

const armyCase = caseStudyBySlug("army-public-school-gorakhpur");
const schools = partnersByCategory("school");

export default function USBPPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="USBP · UDDAN for Schools"
        accent="maroon"
        title={
          <>
            Teacher training, psychometrics, classroom management — <em>under one method</em>.
          </>
        }
        subtitle="USBP is the schools-only turnkey of UDDAN. It runs the five-step UDDAN method against the specific behavioural gaps of K-12 institutions: classroom rhythm under NEP 2020, teacher-student trust, leadership culture, and Class 9-12 career direction."
        meta={[
          { label: "Audience", value: "Schools · K-12" },
          { label: "Schools partnered", value: "21+" },
          { label: "Anchor outcome", value: "Army Public School Gorakhpur · AIR 158" },
        ]}
      />

      {/* USBP brand creative */}
      <Section background="paper" rhythm="tight">
        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          <HeroBanner
            src={usbpCreative.src}
            alt={usbpCreative.alt}
            aspect="4/3"
            caption={usbpCreative.caption}
            meta="School programme · 2017-onward"
            priority
          />
          <HeroBanner
            src={teachersPsychometricCreative.src}
            alt={teachersPsychometricCreative.alt}
            aspect="4/3"
            caption={teachersPsychometricCreative.caption}
            meta="Teacher development module"
          />
        </div>
      </Section>

      {/* What USBP includes */}
      <Section>
        <SectionHead>
          <div>
            <Eyebrow>What USBP includes</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Everything a school <em>actually moves</em> on.
            </SectionTitle>
          </div>
          <Aside>
            Each module ships with its own audit instrument — schools see
            outcomes in three places: classroom, exam, retention.
          </Aside>
        </SectionHead>

        <div className="mt-4 grid gap-px border border-line bg-line sm:grid-cols-2">
          {[
            {
              title: "Teacher Training Programmes",
              body: "NEP 2020 classroom management. Critical thinking instruction. Delivered as 1-day, 3-day or 6-day intensives — depending on school cadence.",
            },
            {
              title: "Teacher Psychometric Assessment",
              body: "Diagnostic for each teacher on cognitive, behavioural and emotional readiness — input for personalised development plans.",
            },
            {
              title: "Student Psychometric Test",
              body: "Class 9-11 cohort assessment — feeds career counselling and the Critical Thinking module that CBSE Head Office, Delhi has coordinated with us on.",
            },
            {
              title: "UPCAT Career Counselling",
              body: "20-minute UPCAT assessment for Class 9-12 — maps each student to 300+ career options. Counselling delivered by Ph.D. IIT-Kanpur psychologist.",
            },
            {
              title: "Administrator Leadership",
              body: "Effective Leadership workshops for principals and admin heads — case examples include S.S.B. Kauriram (6-hour workshop, 2024).",
            },
            {
              title: "Classroom Management under NEP 2020",
              body: "1-day classroom workshop translating NEP-2020 principles into classroom routines — case: Dharmodaya Vidya Vihar Inter College.",
            },
          ].map((m) => (
            <div key={m.title} className="bg-paper p-8">
              <h3 className="font-display text-[22px] font-normal text-ink">
                {m.title}
              </h3>
              <p className="mt-3 font-body text-[15px] leading-relaxed text-ink-soft">
                {m.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Anchor case */}
      {armyCase && (
        <Section background="maroon-deep" rhythm="loose" withGlow>
          <SectionHead>
            <div>
              <Eyebrow inverted>Anchor case</Eyebrow>
              <SectionTitle
                size="md"
                inverted
                accent="gold-soft"
                className="mt-3"
              >
                Army Public School, Gorakhpur — <em>AIR 158</em>.
              </SectionTitle>
            </div>
            <Aside inverted>
              EIL-sponsored UDDAN intervention. Outcome: rank 1 in Gorakhpur,
              within Top 1000 in India.
            </Aside>
          </SectionHead>

          <div className="mt-4 grid gap-12 md:grid-cols-[1fr_1.5fr]">
            <div>
              <CaseCard
                study={armyCase}
                inverted
                imageSrc={caseCardThumbnails[armyCase.slug]?.src}
                imageAlt={caseCardThumbnails[armyCase.slug]?.alt}
              />
            </div>
            <Prose inverted lead>
              <p>
                Engineers India Limited — a Navratna PSU — sponsored a
                full-spectrum UDDAN engagement at Army Public School, Gorakhpur.
                The intervention spanned psychometric assessments for Class
                9-11, teacher training, and an Effective Leadership module for
                administrators.
              </p>
              <p>
                The school&rsquo;s subsequent academic performance — AIR 158, Rank
                1 in Gorakhpur, within Top 1000 in India — is one of the
                outcomes USBP measures against. Episode 2 of the SVANT
                documentary series covers the engagement in detail.
              </p>
            </Prose>
          </div>
        </Section>
      )}

      {/* Schools partnered */}
      <Section>
        <SectionHead>
          <div>
            <Eyebrow>Schools we have worked with</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Twenty-one schools. <em>Six states</em>.
            </SectionTitle>
          </div>
          <Aside>
            From DPS Bokaro to Mission Academy Basti to S.S.B. Kauriram — the
            full school roster (with logos where we have them).
          </Aside>
        </SectionHead>

        <LogoGrid partners={schools} />
        <ProsePartnerList partners={schools} className="mt-8" />
      </Section>

      <FieldNotesBand
        photos={schoolsWorkshopStrip}
        background="paper-warm"
        title={
          <>
            School sessions <em>in delivery</em>.
          </>
        }
        aside="Photographs from documented USBP engagements across UP-East schools — classroom workshops, psychometric assessments, and teacher training."
      />

      <CTABand
        eyebrow="Bring USBP to your school"
        title={
          <>
            Five steps. <em>One academic year</em>. Documented outcomes.
          </>
        }
        subtitle="Tell us your school's specific gap — exam outcomes, retention, classroom rhythm, teacher morale — and we will design the engagement around it."
      />
    </main>
  );
}
