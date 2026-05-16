import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Aside, SectionHead } from "@/components/ui/Aside";
import { Prose } from "@/components/ui/Prose";
import { InsightCard } from "@/components/ui/InsightCard";
import { HeroBanner } from "@/components/ui/HeroBanner";
import { CTABand } from "@/components/sections/CTABand";
import { FieldNotesBand } from "@/components/sections/FieldNotesBand";
import { insights } from "@/data/insights";
import { pageHeroImages, pehchanStrip } from "@/data/photos";

export const metadata: Metadata = pageMetadata({
  title: "PEHCHAN — Environment & Dairy Management",
  description:
    "Organic farming, rainwater harvesting, herbal plantation, dairy through cattle rearing. Cow protection partnership with Sri Radha Baba Gaw Sewa Sansthan, Gorakhpur. R&D portfolio on rice bran oil, bio-diesel from oleaginous yeast, and arsenic in water.",
  path: "/pehchan",
});

const pehchanInsights = insights.filter(
  (i) =>
    i.bucket === "PEHCHAN" ||
    i.slug === "bio-diesel-from-oleaginous-yeast" ||
    i.slug === "arsenic-in-water-paper",
);

export default function PehchanPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Project PEHCHAN"
        accent="sage"
        title={
          <>
            Environment, dairy and <em>applied research</em>.
          </>
        }
        subtitle="PEHCHAN is the Trust's environment-and-dairy work — organic farming, rainwater harvesting, herbal plantation, and cattle rearing for dairy. It is anchored by the long-running cow-protection partnership with Sri Radha Baba Gaw Sewa Sansthan, Gorakhpur, where the founder serves as CEO."
        meta={[
          { label: "Activity streams", value: "Organic · RWH · Herbal · Dairy" },
          {
            label: "Cow protection partner",
            value: "Sri Radha Baba Gaw Sewa Sansthan, Gorakhpur",
          },
          { label: "Research lead", value: "Dr. R.B. Dubey" },
        ]}
      />

      {/* PEHCHAN hero */}
      <Section background="paper" rhythm="tight">
        <HeroBanner
          src={pageHeroImages.pehchan}
          alt="PEHCHAN · Environment, dairy and applied research"
          aspect="21/9"
          caption="PEHCHAN · environment + dairy + research"
          meta="Organic farming · RWH · Herbal · Dairy"
          priority
        />
      </Section>

      <Section>
        <div className="grid gap-14 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <div>
            <Eyebrow>What PEHCHAN does</Eyebrow>
            <SectionTitle size="md" className="mt-3" accent="sage">
              Four activity streams. <em>One research portfolio</em>.
            </SectionTitle>
          </div>
          <Prose lead>
            <p>
              PEHCHAN combines on-ground rural environmental work with a
              steady applied-research stream. The on-ground work runs across
              four streams: organic farming, rainwater harvesting, herbal
              plantation, and dairy through cattle rearing.
            </p>
            <p>
              The research stream — led by Dr. R.B. Dubey, the Trust&rsquo;s
              senior guest expert — has produced published work on rice bran
              oil&rsquo;s antioxidant profile (Oct 2017), bio-diesel extraction
              from oleaginous yeast (Oct 2017), and arsenic contamination in
              water (international conference paper, Oct 2017). A follow-up paper
              on the cholesterol-lowering effect of rice bran oil was published
              in November 2017.
            </p>
            <p>
              The cow-protection partnership with Sri Radha Baba Gaw Sewa
              Sansthan, Gorakhpur — where the founder serves as CEO — gives
              PEHCHAN its dairy backbone. Documentaries on the partnership are
              part of the SVANT video archive.
            </p>
          </Prose>
        </div>
      </Section>

      {/* Streams */}
      <Section background="paper-warm">
        <SectionHead>
          <div>
            <Eyebrow>Activity streams</Eyebrow>
            <SectionTitle size="md" className="mt-3" accent="sage">
              On-ground work.
            </SectionTitle>
          </div>
        </SectionHead>

        <div className="mt-4 grid gap-px border border-line bg-line sm:grid-cols-2">
          {[
            {
              t: "Organic Farming",
              b: "Seed cultivation, soil restoration, and zero-synthetic pesticide demonstrations in PEHCHAN villages.",
            },
            {
              t: "Rainwater Harvesting",
              b: "Catchment work in UP-East villages, designed for sub-district replication after the first 1-2 monsoon cycles.",
            },
            {
              t: "Herbal Plantation",
              b: "Medicinal-plant cultivation with downstream linkages to ayurvedic awareness work under UTTHAN.",
            },
            {
              t: "Dairy Through Cattle Rearing",
              b: "Anchored by the cow-protection partnership with Sri Radha Baba Gaw Sewa Sansthan, Gorakhpur.",
            },
          ].map((s) => (
            <div key={s.t} className="bg-paper p-8">
              <h3 className="font-display text-[22px] font-normal text-ink">
                {s.t}
              </h3>
              <p className="mt-3 font-body text-[15px] leading-relaxed text-ink-soft">
                {s.b}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Research portfolio */}
      <Section>
        <SectionHead>
          <div>
            <Eyebrow>Research portfolio</Eyebrow>
            <SectionTitle size="md" className="mt-3" accent="sage">
              Published work from the <em>SVANT research desk</em>.
            </SectionTitle>
          </div>
          <Aside>
            Selected from PEHCHAN&rsquo;s research output. Lead author{" "}
            <em className="italic">Dr. R.B. Dubey</em> — with mentor input from
            Dr. Deepak Kumar Bhattacharya (Ex Professor, Raja Bazar Science
            College).
          </Aside>
        </SectionHead>

        <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {pehchanInsights.map((i) => (
            <InsightCard key={i.slug} insight={i} />
          ))}
        </div>
      </Section>

      {/* The cow protection partnership */}
      <Section background="paper-warm">
        <div className="grid gap-12 md:grid-cols-[1fr_1.5fr] md:gap-20">
          <div>
            <Eyebrow>Anchor partnership · Gorakhpur</Eyebrow>
            <SectionTitle size="md" className="mt-3" accent="sage">
              Sri Radha Baba Gaw Sewa Sansthan.
            </SectionTitle>
          </div>
          <Prose lead>
            <p>
              The cow-protection partnership with Sri Radha Baba Gaw Sewa
              Sansthan, Gorakhpur, is PEHCHAN&rsquo;s longest-running
              relationship. The founder of SVANT — Rashmi Ranjan — serves as
              CEO of the Sansthan, which gives PEHCHAN&rsquo;s dairy work a
              direct operating arm and a credible governance link.
            </p>
            <p>
              The partnership supports the Trust&rsquo;s rural cattle-rearing
              programme, dairy product distribution, and the SVANT documentary
              series covering cow protection and rearing methods. Video archive
              available on the{" "}
              <em className="italic">UDDAN By Rashmi Ranjan</em> YouTube
              channel.
            </p>
          </Prose>
        </div>
      </Section>

      <FieldNotesBand
        photos={pehchanStrip}
        eyebrow="PEHCHAN · in the field"
        title={
          <>
            Rural environment and dairy <em>work in progress</em>.
          </>
        }
        aside="Photographs from PEHCHAN field engagements — organic farming demonstrations, dairy partnership activity, and rural environmental programmes."
      />

      <CTABand
        eyebrow="Collaborate with PEHCHAN"
        title={
          <>
            Research. <em>Dairy</em>. Environment. Rural.
          </>
        }
        subtitle="Universities, foundations, dairy cooperatives, and CSR partners — talk to us about a multi-year PEHCHAN collaboration."
      />
    </main>
  );
}
