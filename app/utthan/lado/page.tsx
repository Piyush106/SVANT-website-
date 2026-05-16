import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Aside, SectionHead } from "@/components/ui/Aside";
import { Prose } from "@/components/ui/Prose";
import { CaseCard } from "@/components/ui/CaseCard";
import { CTABand } from "@/components/sections/CTABand";
import { FieldNotesBand } from "@/components/sections/FieldNotesBand";
import { caseStudyBySlug } from "@/data/cases";
import { caseCardThumbnails, ladoStrip } from "@/data/photos";

export const metadata: Metadata = pageMetadata({
  title: "LADO — Rural Women Self-Employment Initiative",
  description:
    "Under Project UTTHAN. Self-help group formation, micro-entrepreneurship training, market access, and community-led economic groundwork. Anchor case: Gurjar Society Community Marriage Programme, Rajasthan, 2018 — 36 couples.",
  path: "/utthan/lado",
});

const ladoCase = caseStudyBySlug("lado-rural-women");

export default function LadoPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow={"UTTHAN sub-initiative · लाडो (LADO)"}
        accent="dusk"
        title={
          <>
            Rural women, <em>real livelihoods</em>.
          </>
        }
        subtitle={
          "LADO — लाडो — is UTTHAN's rural self-employment initiative. The name carries the affection an Indian household has for its daughters; the work is the economic groundwork that makes that affection more than sentiment."
        }
        meta={[
          { label: "Operating regions", value: "UP-East · Bihar · Rajasthan" },
          { label: "Anchor case", value: "Gurjar Society, Rajasthan · 2018" },
          { label: "Couples married (anchor)", value: "36" },
        ]}
      />

      <Section>
        <div className="grid gap-14 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <div>
            <Eyebrow>What LADO does</Eyebrow>
            <SectionTitle size="md" className="mt-3" accent="dusk">
              SHGs. Training. <em>Market access</em>.
            </SectionTitle>
          </div>
          <Prose lead>
            <p>
              LADO runs three concurrent work streams: forming and supporting
              women&rsquo;s self-help groups across rural blocks of UP-East,
              Bihar and Rajasthan; training rural women in micro-entrepreneurship
              and financial literacy; and seeding pathways to market access for
              the products and services those groups generate.
            </p>
            <p>
              SVANT&rsquo;s broader UDDAN methodology and rural network give
              LADO an unusual edge — the SHGs that form under LADO sit inside a
              wider ecosystem that already includes corporate procurement
              relationships, urban distribution partners, and a senior-talent
              placement arm that can route demand to rural supply.
            </p>
          </Prose>
        </div>
      </Section>

      {/* The Gurjar Society case */}
      <Section background="paper-warm">
        <div className="grid gap-12 md:grid-cols-[1fr_1.5fr] md:gap-20">
          <div>
            <Eyebrow>Anchor case · Rajasthan · 2018</Eyebrow>
            <SectionTitle size="md" className="mt-3" accent="dusk">
              Gurjar Society Community Marriage Programme — <em>36 couples</em>.
            </SectionTitle>
            {ladoCase && (
              <div className="mt-8">
                <CaseCard
                  study={ladoCase}
                  imageSrc={caseCardThumbnails[ladoCase.slug]?.src}
                  imageAlt={caseCardThumbnails[ladoCase.slug]?.alt}
                />
              </div>
            )}
          </div>
          <Prose lead>
            <p>
              In 2018, SVANT partnered with the Gurjar Society in Rajasthan on a
              community-led marriage programme. The headline number — 36 couples
              married in a single community-led ceremony — sits on top of months
              of women-led economic groundwork: SHGs formed, financial-literacy
              modules run, and stipends arranged through the partnering society.
            </p>
            <p>
              The community-marriage format is itself a women-empowerment
              instrument. It collapses the dowry-and-display economics that put
              rural families into debt and replaces them with a peer-supported
              ceremony in which women&rsquo;s economic agency is the
              precondition, not the afterthought.
            </p>
            <p>
              LADO continues to seed similar cohorts across Rajasthan, Bihar and
              UP-East. The work has not been scaled into a national programme —
              the design is district-specific by intent — but the framework is
              now portable to any community partner willing to anchor the
              economic groundwork.
            </p>
          </Prose>
        </div>
      </Section>

      {/* How a LADO chapter starts */}
      <Section>
        <SectionHead>
          <div>
            <Eyebrow>How a LADO chapter starts</Eyebrow>
            <SectionTitle size="md" className="mt-3" accent="dusk">
              Five stages, <em>district by district</em>.
            </SectionTitle>
          </div>
          <Aside>
            LADO is intentionally not a franchise — every chapter is anchored by
            a local society or NGO partner.
          </Aside>
        </SectionHead>

        <ol className="mt-4 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {[
            { t: "Anchor partner identified", b: "A community society, panchayat, or local NGO commits to leading the chapter." },
            { t: "SHGs formed", b: "10-25 women per group; mixed-age cohorts work better than single-generation." },
            { t: "Training delivered", b: "Financial literacy, micro-entrepreneurship, basic legal awareness." },
            { t: "Market access seeded", b: "Connections to urban buyers, e-commerce channels, or SVANT's corporate partners." },
            { t: "Outcome documented", b: "Months 6-12 audit on income, debt, school enrolment, and time on unpaid labour." },
          ].map((step, i) => (
            <li key={step.t} className="bg-paper p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-dusk">
                Stage {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-display text-[20px] font-normal text-ink">
                {step.t}
              </h3>
              <p className="mt-2 font-body text-[14px] leading-relaxed text-ink-soft">
                {step.b}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <FieldNotesBand
        photos={ladoStrip}
        background="paper-warm"
        eyebrow="LADO · in the field"
        title={
          <>
            <em>Rural community</em> work.
          </>
        }
        aside="Photographs from LADO field engagements across UP-East, Bihar and Rajasthan — community gatherings, SHG sessions and women-led economic groundwork."
      />

      <CTABand
        eyebrow="Seed a LADO chapter in your district"
        title={
          <>
            One community partner. <em>Months of groundwork</em>. Real income.
          </>
        }
        subtitle="If you anchor a local society, panchayat, or NGO and want LADO seeded in your district — start a conversation through the contact page."
      />
    </main>
  );
}
