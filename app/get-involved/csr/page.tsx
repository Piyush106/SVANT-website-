import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SectionHead } from "@/components/ui/Aside";
import { Prose } from "@/components/ui/Prose";
import { LogoGrid, ProsePartnerList } from "@/components/ui/LogoTile";
import { CaseCard } from "@/components/ui/CaseCard";
import { CTABand } from "@/components/sections/CTABand";
import { partnersByCategory } from "@/data/partners";
import { caseStudies } from "@/data/cases";
import { caseCardThumbnails } from "@/data/photos";

export const metadata: Metadata = pageMetadata({
  title: "CSR Partnership",
  description:
    "Vetted CSR delivery partner since 2010 — measurable behavioural and educational outcomes across PSU, government and corporate engagements. Repeat partner with IICM (Coal India), EIL, TCIL, BHEL, India Post, India Glycols, Gallantt Ispat.",
  path: "/get-involved/csr",
});

const csrTracks = [
  {
    title: "Education & Skill Development",
    body: "USBP for schools, USDP for colleges, UPCAT career assessments at scale, MDPs for faculty. Strong fit for CSR mandates around education and employability.",
    related: "USBP · USDP · UPCAT",
  },
  {
    title: "Corporate / PSU Workforce Development",
    body: "UCMP — behavioural training, business process re-engineering, leadership workshops. Strong fit for in-house CSR around L&D for own workforce + extended supplier networks.",
    related: "UCMP · IICM · EIL · Gallantt Ispat",
  },
  {
    title: "Women's Empowerment & Health",
    body: "UTTHAN programmes — awareness camps, healthcare camps, women's safety drives, cancer support, ayurvedic awareness, LADO rural self-employment. Strong fit for women-focused CSR.",
    related: "UTTHAN · LADO · BCAS Delhi University",
  },
  {
    title: "Environment & Rural Sustainability",
    body: "PEHCHAN — organic farming, rainwater harvesting, herbal plantation, dairy through cattle rearing. Backed by Dr. R.B. Dubey's research stream. Strong fit for environment + rural-livelihood CSR.",
    related: "PEHCHAN · Sri Radha Baba Gaw Sewa Sansthan",
  },
];

const psus = partnersByCategory("psu-govt");
const corporates = partnersByCategory("corporate");
const csrCases = caseStudies.filter(
  (c) =>
    c.slug === "iicm-coal-india" ||
    c.slug === "gallantt-ispat-2025" ||
    c.slug === "lado-rural-women",
);

export default function CSRPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Get Involved · CSR partnership"
        title={
          <>
            CSR with <em>documented behavioural outcomes</em>.
          </>
        }
        subtitle="SVANT has been a vetted CSR delivery partner since 2010 — for Navratnas, listed corporates, and government bodies. The work is structured, audited, and measurable against the institution's own metrics."
        meta={[
          { label: "CSR partner since", value: "2010" },
          { label: "Repeat partnerships", value: "Multi-year with IICM, EIL, India Post, TCIL" },
          { label: "Featured engagement", value: "Gallantt Ispat · 2025" },
        ]}
      />

      <Section>
        <div className="grid gap-14 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <div>
            <Eyebrow>Why partner with SVANT</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Behavioural outcomes that <em>audit through</em>.
            </SectionTitle>
          </div>
          <Prose lead>
            <p>
              CSR teams pick SVANT for three reasons. First, the work is
              structured — each engagement runs the five-step UDDAN method, with
              psychometric baselines, designed-for-institution curriculum,
              workshop delivery, behavioural drills, and an outcome audit.
              Second, the work compounds — most engagements move from one-off
              to multi-year (IICM is into its eighth year, India Post is
              region-wide, EIL underwrites entire school engagements). Third,
              the institutional credentials are real — NIF-DST certification,
              CBSE Head Office coordination, World Bank Group certification.
            </p>
            <p>
              The work also has a clean CSR-reporting profile: every statistic
              SVANT publishes carries a source, every engagement is documented,
              and every outcome is measurable against the institution&rsquo;s
              own metrics — exam outcomes, productivity, retention, morale.
            </p>
          </Prose>
        </div>
      </Section>

      <Section background="paper-warm">
        <SectionHead>
          <div>
            <Eyebrow>Four CSR tracks</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Pick the mandate that <em>fits your CSR thesis</em>.
            </SectionTitle>
          </div>
        </SectionHead>

        <div className="mt-4 grid gap-px border border-line bg-line sm:grid-cols-2">
          {csrTracks.map((t) => (
            <div key={t.title} className="bg-paper p-8">
              <h3 className="font-display text-[24px] font-normal text-ink">
                {t.title}
              </h3>
              <p className="mt-3 font-body text-[15px] leading-relaxed text-ink-soft">
                {t.body}
              </p>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
                Relevant programmes: {t.related}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead>
          <div>
            <Eyebrow>Anchor CSR cases</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Three engagements <em>worth reading</em>.
            </SectionTitle>
          </div>
        </SectionHead>
        <div className="mt-4 grid gap-6 md:grid-cols-3">
          {csrCases.map((c) => {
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
            <Eyebrow>Existing CSR partners</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Government, PSU and corporate.
            </SectionTitle>
          </div>
        </SectionHead>
        <LogoGrid partners={psus} />
        <ProsePartnerList partners={psus} className="mt-8" />
        <div className="mt-12 border-t border-line pt-8">
          <LogoGrid partners={corporates} />
          <ProsePartnerList partners={corporates} className="mt-8" />
        </div>
      </Section>

      <CTABand
        eyebrow="CSR partnership inquiry"
        title={
          <>
            Tell us your CSR <em>mandate, budget and timeline</em>.
          </>
        }
        subtitle="The conversation moves quickest when we know your CSR thesis, geographic preferences, and reporting cadence."
      />
    </main>
  );
}
