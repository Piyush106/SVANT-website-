import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Aside, SectionHead } from "@/components/ui/Aside";
import { Prose } from "@/components/ui/Prose";
import { Button } from "@/components/ui/Button";
import { HeroBanner } from "@/components/ui/HeroBanner";
import { CTABand } from "@/components/sections/CTABand";
import { FieldNotesBand } from "@/components/sections/FieldNotesBand";
import { upcatCreative, upcatStrip } from "@/data/photos";

export const metadata: Metadata = pageMetadata({
  title: "UPCAT — Personality-Based Career Assessment",
  description:
    "20-minute personality assessment for students Class 9-12 mapping them to 300+ career options. Counselling delivered by Ph.D. IIT-Kanpur psychologist with 30+ years of practice. CBSE Head Office-coordinated on Critical Thinking.",
  path: "/uddan/upcat",
});

export default function UPCATPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="UPCAT · Personality-Based Career Assessment"
        accent="maroon"
        title={
          <>
            Twenty minutes to <em>three hundred careers</em>.
          </>
        }
        subtitle="UPCAT is SVANT's flagship career-assessment tool for students Class 9-12. A short personality test, administered by a Ph.D. IIT-Kanpur psychologist with 30+ years of practice, produces a personalised career-direction map across 300+ vetted career options."
        meta={[
          { label: "Class", value: "9 — 12" },
          { label: "Duration", value: "20 minutes" },
          { label: "Career options mapped", value: "300+" },
          { label: "Counsellor", value: "Ph.D. IIT Kanpur · 30+ years" },
        ]}
      />

      {/* UPCAT brand creative */}
      <Section background="paper" rhythm="tight">
        <HeroBanner
          src={upcatCreative.src}
          alt={upcatCreative.alt}
          aspect="16/9"
          caption={upcatCreative.caption}
          meta="UPCAT · 1st time in India · 300+ careers"
          priority
        />
      </Section>

      {/* The format */}
      <Section>
        <div className="grid gap-14 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <div>
            <Eyebrow>The UPCAT format</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              A short test, a long <em>conversation</em>.
            </SectionTitle>
          </div>
          <Prose lead>
            <p>
              UPCAT is built on a 20-minute personality assessment that is
              calibrated for Indian school students Class 9-12. The test maps
              cognitive style, motivational drivers, and behavioural patterns
              against a database of 300+ career options that have been vetted
              for Indian employability and aspiration profiles.
            </p>
            <p>
              The counselling that follows the test is what most assessment
              services skip — and what makes UPCAT useful. Sessions are run by
              SVANT&rsquo;s UDDAN Expert Psychologist, who holds a Ph.D. from
              IIT Kanpur and has thirty-plus years of practice in psychometric
              assessment and counselling.
            </p>
            <p>
              UPCAT is also the foundation of UDDAN&rsquo;s coordination with{" "}
              <strong>CBSE Head Office, Delhi</strong> on the Psychometric Test
              for Critical Thinking — rolled out to students, teachers and
              parents.
            </p>
          </Prose>
        </div>
      </Section>

      {/* Who it serves */}
      <Section background="paper-warm">
        <SectionHead>
          <div>
            <Eyebrow>Who UPCAT serves</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Three audiences. <em>One assessment</em>.
            </SectionTitle>
          </div>
          <Aside>
            UPCAT bookings come through parents, students, and school
            administrations — depending on whether it&rsquo;s a 1:1 or a cohort
            engagement.
          </Aside>
        </SectionHead>

        <div className="mt-4 grid gap-6 md:grid-cols-3">
          {[
            {
              t: "For Parents",
              b: "Book a 1:1 UPCAT for your child (Class 9-12). 20-minute test followed by a counselling session. We will email you a full career-direction report.",
              link: { label: "Talk to us about a 1:1", href: "/contact" },
            },
            {
              t: "For Students",
              b: "If you are in Class 9-12 and want UPCAT yourself — share your phone with your parent or principal and we will route the conversation.",
              link: { label: "Reach the team", href: "/contact" },
            },
            {
              t: "For Schools",
              b: "Cohort UPCAT runs at a per-student rate with on-site counselling and a school-level outcome dashboard. Includes the Teacher Psychometric module.",
              link: { label: "Request a school engagement", href: "/contact" },
            },
          ].map((a) => (
            <article
              key={a.t}
              className="flex h-full flex-col border border-line bg-paper p-8"
            >
              <h3 className="font-display text-[24px] font-normal text-ink">
                {a.t}
              </h3>
              <p className="mt-4 flex-1 font-body text-[15px] leading-relaxed text-ink-soft">
                {a.b}
              </p>
              <div className="mt-6">
                <Link
                  href={a.link.href}
                  className="inline-flex items-center gap-2 border-b border-ink pb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink transition-colors hover:border-terracotta hover:text-terracotta"
                >
                  {a.link.label}
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* What the report covers */}
      <Section>
        <SectionHead>
          <div>
            <Eyebrow>What the UPCAT report covers</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Six pages. <em>Three hundred options</em>. Honest.
            </SectionTitle>
          </div>
        </SectionHead>

        <ol className="mt-4 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Personality profile — cognitive style + motivational drivers",
            "Top 30 career options aligned to the profile",
            "Wider 300+ option universe with fit ratings",
            "Subject-stream recommendations for Class 11-12",
            "Skills to develop in the next 12-24 months",
            "Counselling notes + suggested next conversations",
          ].map((line, i) => (
            <li key={line} className="bg-paper p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-terracotta">
                {String(i + 1).padStart(2, "0")}
              </p>
              <p className="mt-3 font-body text-[15px] leading-relaxed text-ink">
                {line}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Booking note */}
      <Section background="paper-warm">
        <div className="grid gap-12 md:grid-cols-[1fr_1.5fr] md:items-center md:gap-20">
          <div>
            <Eyebrow>Booking</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              How to book a UPCAT.
            </SectionTitle>
          </div>
          <div className="border border-line bg-paper p-8">
            <Prose>
              <p>
                Bookings are taken by phone or email. Once the founder team
                confirms availability, we will send the assessment link, schedule
                the counselling session, and follow up with the written report.
              </p>
              <p>
                There is no online checkout — every UPCAT begins with a short
                conversation so we understand who the report is for.
              </p>
            </Prose>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/contact" withArrow>
                Reach the SVANT team
              </Button>
              <Button href="tel:+917034777277" variant="ghost">
                Call +91 7034 777 277
              </Button>
            </div>
          </div>
        </div>
      </Section>

      <FieldNotesBand
        photos={upcatStrip}
        background="paper-warm"
        eyebrow="UPCAT counselling · in delivery"
        title={
          <>
            Twenty minutes per student. <em>Three hundred careers</em>.
          </>
        }
        aside="Photographs from UPCAT counselling sessions — career discussions with Class 9-12 students, parent-counsellor meetings, and school cohort engagements."
      />

      <CTABand
        eyebrow="UPCAT for your child or your school"
        title={
          <>
            Twenty minutes. <em>One conversation</em>.
          </>
        }
        subtitle="Class 9-12 students · 300+ career options · counselling by a Ph.D. IIT-Kanpur psychologist with three decades of practice."
      />
    </main>
  );
}
