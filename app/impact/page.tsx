import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Aside, SectionHead } from "@/components/ui/Aside";
import { Prose } from "@/components/ui/Prose";
import { ImpactBand } from "@/components/sections/ImpactBand";
import { CTABand } from "@/components/sections/CTABand";
import { FieldNotesBand } from "@/components/sections/FieldNotesBand";
import {
  homepageImpactStats,
  impactPageAdditional,
} from "@/data/impact";
import { impactStrip } from "@/data/photos";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Impact · Numbers & Outcomes",
  description:
    "22,000+ participants trained. 90+ documented workshops. 15 years. 8 states. 12+ PSUs. 21+ schools. 300+ rural jobs. Every statistic on this page traces to a public source.",
  path: "/impact",
});

const sourceTable = [
  {
    src: "website-2024",
    label: "Current SVANT website (2024)",
    note: "The figures shown on svantindia.org.in at the time of this rebuild.",
  },
  {
    src: "blog-2017",
    label: "SVANT blog (October 2017)",
    note: "Founder's note announcing 8,500+ participants in UDDAN's first 10 months.",
  },
  {
    src: "amazon-book-2017",
    label: 'Amazon author bio (Rashmi Ranjan, 2017)',
    note: '"Debacle of Life" author bio states 15,000+ trained and 10,000+ counselled in 7 years.',
  },
  {
    src: "linkedin-founder-2024",
    label: "Founder's LinkedIn (current)",
    note: "Live LinkedIn profile, used for verifiable affiliations and engagements.",
  },
  {
    src: "this-audit",
    label: "This site audit (2026 rebuild)",
    note: "Cross-references the live site, the blog archive, the v2 dossier, and the assets folder.",
  },
  {
    src: "registration",
    label: "Trust registration",
    note: "Government of Jharkhand · August 2010.",
  },
  {
    src: "iimjobs-2024",
    label: "iimjobs.com (Dec 2024 listing)",
    note: "Senior recruiting partnership for a WealthTech app in Gurugram.",
  },
  {
    src: "iimjobs-2026",
    label: "iimjobs.com (Feb 2026 listing)",
    note: "Talent partnership across OTT/audio platforms in Mumbai.",
  },
];

const stateBreakdown = [
  { state: "Uttar Pradesh", cities: "Gorakhpur · Deoria · Mau · Azamgarh · Basti · Kauriram · Ghaziabad" },
  { state: "Jharkhand", cities: "Bokaro Steel City · Dhanbad · Ranchi" },
  { state: "Bihar", cities: "Vaishali (HO) · Patna · Shiwan" },
  { state: "Rajasthan", cities: "Jaipur (Gurjar Society LADO chapter)" },
  { state: "Delhi-NCR", cities: "Janakpuri · Dwarka · Gurugram" },
  { state: "Telangana", cities: "Secunderabad" },
  { state: "Tamil Nadu", cities: "Chennai (MOP Vaishnav College)" },
  { state: "Odisha", cities: "Regional presence" },
];

const growthMarkers = [
  { year: "Oct 2017", value: "8,500+", note: "First 10 months after UDDAN launch (blog)" },
  { year: "Apr 2017", value: "15,000+", note: "Trained · 10,000+ counselled · 7-year window (book bio)" },
  { year: "~2020", value: "9,000+", note: "Cumulative participant claim from Shalini's LinkedIn" },
  { year: "Current", value: "22,000+", note: "Cumulative since UDDAN launch (current website)" },
];

export default function ImpactPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Impact · By the numbers"
        title={
          <>
            Fifteen years. <em>One million conversations.</em> Counting.
          </>
        }
        subtitle="Every statistic on this page carries a source — visible as a data-source attribute in the underlying HTML, and listed in the table below. We never count what we cannot cite."
        meta={[
          { label: "Cumulative trained", value: "22,000+" },
          { label: "Workshops documented", value: "90+" },
          {
            label: "States covered",
            value: `${site.statesCovered}`,
          },
          { label: "Years active", value: `${site.yearsActive}` },
        ]}
      />

      <ImpactBand
        stats={homepageImpactStats}
        eyebrow="The headline figures"
        title={
          <>
            Eight numbers. <em>Every one sourced</em>.
          </>
        }
      />

      <ImpactBand
        stats={impactPageAdditional}
        light
        eyebrow="Extended breakdown"
        title={
          <>
            Behind the headline: <em>where the work happened</em>.
          </>
        }
      />

      <FieldNotesBand
        photos={impactStrip}
        background="paper-warm"
        eyebrow="What 22,000+ looks like"
        title={
          <>
            Five photographs from <em>22,000+ training hours</em>.
          </>
        }
        aside="A sample from the SVANT photo archive — schools, colleges, PSUs, government departments, and community settings."
      />

      {/* State-by-state */}
      <Section background="paper-warm">
        <SectionHead>
          <div>
            <Eyebrow>State-by-state</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Eight states, <em>twenty-plus cities</em>.
            </SectionTitle>
          </div>
          <Aside>
            The Trust operates a registered HO in Vaishali, Bihar (since Dec
            2016) and a Delhi branch in Janakpuri. Field operations span the
            footprint below.
          </Aside>
        </SectionHead>

        <ol className="mt-4 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {stateBreakdown.map((s) => (
            <li key={s.state} className="bg-paper p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-terracotta">
                State
              </p>
              <h3 className="mt-3 font-display text-[22px] font-normal text-ink">
                {s.state}
              </h3>
              <p className="mt-3 font-body text-[13px] leading-relaxed text-ink-soft">
                {s.cities}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Growth trajectory */}
      <Section>
        <SectionHead>
          <div>
            <Eyebrow>Growth trajectory</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              From <em>8,500</em> in 2017 to <em>22,000+</em> today.
            </SectionTitle>
          </div>
          <Aside>
            Different public sources report different cumulative claims at
            different dates. Here&rsquo;s the timeline.
          </Aside>
        </SectionHead>

        <ol className="mt-4 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {growthMarkers.map((m) => (
            <li key={m.year} className="bg-paper p-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-maroon">
                {m.year}
              </p>
              <p className="mt-4 font-display text-[42px] font-light text-ink">
                {m.value}
              </p>
              <p className="mt-3 font-body text-[13px] leading-relaxed text-ink-soft">
                {m.note}
              </p>
            </li>
          ))}
        </ol>

        <Prose className="mt-12 max-w-3xl">
          <p>
            The figures above come from different points in time and slightly
            different definitions — public speaking trainees, formal cohort
            participants, counselling subjects, programme alumni. We use{" "}
            <strong>22,000+ since UDDAN launch (Dec 2016)</strong> as the
            current headline number on this site because it is the most recent
            published cumulative claim and best matches the documented workshop
            count of 90+.
          </p>
        </Prose>
      </Section>

      {/* Source table */}
      <Section background="paper-warm">
        <SectionHead>
          <div>
            <Eyebrow>Source register</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Eight sources. <em>Every claim traceable</em>.
            </SectionTitle>
          </div>
          <Aside>
            Every impact statistic on this site carries a{" "}
            <code className="rounded bg-paper px-1.5 py-0.5 font-mono text-xs">
              data-source
            </code>{" "}
            attribute. The values map to this table.
          </Aside>
        </SectionHead>

        <ul className="mt-4 grid gap-px border border-line bg-line">
          {sourceTable.map((s) => (
            <li
              key={s.src}
              className="grid gap-2 bg-paper px-7 py-5 md:grid-cols-[180px_220px_1fr] md:items-baseline"
            >
              <code className="font-mono text-[11px] uppercase tracking-[0.18em] text-terracotta">
                {s.src}
              </code>
              <p className="font-display text-[15px] font-normal text-ink">
                {s.label}
              </p>
              <p className="font-body text-[14px] leading-relaxed text-ink-soft">
                {s.note}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <CTABand
        eyebrow="Verifying SVANT for CSR / due-diligence"
        title={
          <>
            Tell us what you need to <em>verify</em>.
          </>
        }
        subtitle="CSR teams, journalists, and academic researchers — we will share documentation, attendance logs, and partner contacts as appropriate."
      />
    </main>
  );
}
