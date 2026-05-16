import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Aside, SectionHead } from "@/components/ui/Aside";
import { AwardsGrid } from "@/components/ui/AwardBadge";
import { PhotoStrip } from "@/components/ui/PhotoStrip";
import { CTABand } from "@/components/sections/CTABand";
import { awards } from "@/data/awards";
import { pressClippingsStrip } from "@/data/photos";

export const metadata: Metadata = pageMetadata({
  title: "Press, Awards & Recognition",
  description:
    "Asian Education Award. Rotary Youth Leadership Award. NIF-DST GOI certification. World Bank Public Procurement. CBSE Critical Thinking coordination. Times of India World Humanitarian Day 2013.",
  path: "/press",
});

const pressMentions = [
  {
    date: "August 2013",
    outlet: "Times of India",
    title:
      "Invited participation · World Humanitarian Day · India International Center",
    body: "Times of India 175-years celebration. Panel discussion on rebuilding post-disaster Uttarakhand, alongside Bhaiyyu Maharaj, Mrs. Meenakshi Lekhi, and Mr. S.D. Sharma (Resident Commissioner, Uttarakhand). Location: India International Center, Lodi Estate, New Delhi.",
  },
  {
    date: "2024 — 2025",
    outlet: "IIM Indore",
    title: "Speaker · French Day cultural exchange",
    body: "Founder Rashmi Ranjan invited as speaker at IIM Indore's French Day event — bridging Indian education and the change-management lens.",
  },
  {
    date: "2024 — 2025",
    outlet: "University of Denver, USA",
    title: "Internationalisation Week engagement",
    body: "Cross-border engagement with the University of Denver during their Internationalisation Week — on NGO/academic collaboration models.",
  },
  {
    date: "May 2020",
    outlet: "SVANT Bulletin",
    title: "Sampark20 — Interstate Inter-School Competition",
    body: "UDDAN National School News Bulletin covering the Sampark20 schools' interstate competition.",
  },
];

const documentaries = [
  "Army Public School Gorakhpur · Episode 2",
  "Sanskriti Public School, Gorakhpur",
  "Evergreen World School, Gorakhpur",
  "King's Eden International School, Mau",
  "Cow Protection & Rearing · Sri Radha Baba Gaw Sewa Sansthan",
  "UDDAN @ Navals National Academy, Kushumi-Gorakhpur",
];

export default function PressPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Press · Awards · Recognition"
        title={
          <>
            What the system has <em>said</em> about us.
          </>
        }
        subtitle="National and international recognitions, press engagements, and the SVANT documentary library. Awards listed below are received by either the Trust or by the founder, Rashmi Ranjan, in the course of running SVANT projects."
        meta={[
          { label: "Awards documented", value: `${awards.length}` },
          { label: "Press mentions", value: `${pressMentions.length}` },
          { label: "Earliest", value: "August 2013 — TOI" },
        ]}
      />

      {/* Awards */}
      <Section>
        <SectionHead>
          <div>
            <Eyebrow>Awards &amp; credentials</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Eight recognitions across <em>three jurisdictions</em>.
            </SectionTitle>
          </div>
          <Aside>
            India · United States · World Bank Group. Several awards are
            held by founder Rashmi Ranjan in the course of SVANT work.
          </Aside>
        </SectionHead>
        <AwardsGrid awards={awards} className="mt-4" />
      </Section>

      {/* News clippings gallery */}
      <Section>
        <SectionHead>
          <div>
            <Eyebrow>News clippings · SVANT archive</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Six clippings from the <em>SVANT press archive</em>.
            </SectionTitle>
          </div>
          <Aside>
            Newspaper coverage of UDDAN and SVANT programmes — scanned from
            the trust&rsquo;s physical archive.
          </Aside>
        </SectionHead>
        <PhotoStrip
          photos={pressClippingsStrip}
          aspect="1/1"
          cols={3}
          className="mt-4"
        />
      </Section>

      {/* Press mentions */}
      <Section background="paper-warm">
        <SectionHead>
          <div>
            <Eyebrow>Press &amp; speaking engagements</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              From <em>Times of India 2013</em> to IIM Indore 2025.
            </SectionTitle>
          </div>
        </SectionHead>

        <ol className="mt-4 grid gap-px border border-line bg-line">
          {pressMentions.map((m) => (
            <li
              key={`${m.date}-${m.outlet}`}
              className="grid gap-3 bg-paper px-7 py-7 md:grid-cols-[180px_200px_1fr] md:items-baseline"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-maroon">
                {m.date}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-terracotta">
                {m.outlet}
              </p>
              <div>
                <h3 className="font-display text-[20px] font-normal leading-tight text-ink">
                  {m.title}
                </h3>
                <p className="mt-2 font-body text-[14px] leading-relaxed text-ink-soft">
                  {m.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* Documentaries */}
      <Section>
        <SectionHead>
          <div>
            <Eyebrow>SVANT documentary library</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Six anchor films from the <em>UDDAN archive</em>.
            </SectionTitle>
          </div>
          <Aside>
            Documentaries from the &ldquo;UDDAN By Rashmi Ranjan&rdquo; YouTube
            channel — built around school engagements, cow protection, and
            programme overviews.
          </Aside>
        </SectionHead>

        <ul className="mt-4 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {documentaries.map((d, i) => (
            <li key={d} className="bg-paper p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
                Film {String(i + 1).padStart(2, "0")}
              </p>
              <p className="mt-3 font-display text-[18px] font-normal leading-snug text-ink">
                {d}
              </p>
            </li>
          ))}
        </ul>

        <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
          Full archive ·{" "}
          <a
            href="https://www.youtube.com/channel/UCUW4673Mmtb_IRIlr7S5UFg"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-from-font underline-offset-4 hover:text-terracotta"
          >
            UDDAN By Rashmi Ranjan on YouTube →
          </a>
        </p>
      </Section>

      <CTABand
        eyebrow="Press & media enquiries"
        title={
          <>
            Speaking engagements, profiles, <em>press kits</em>.
          </>
        }
        subtitle="Journalists, broadcasters, podcast hosts — reach the SVANT team through the contact page. Press kits available on request."
      />
    </main>
  );
}
