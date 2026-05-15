import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Aside, SectionHead } from "@/components/ui/Aside";
import { Prose } from "@/components/ui/Prose";
import { CTABand } from "@/components/sections/CTABand";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Transparency · Governance & Compliance",
  description:
    "Registration credentials, governance structure, and available compliance documents. 80G/12A status, annual reports, and audit information are added as the trust shares them.",
  path: "/transparency",
});

const pendingItems = [
  {
    label: "Exact registration number under Govt. of Jharkhand",
    note: "Pending — to be filled by the trust",
  },
  {
    label: "80G / 12A registration certificate",
    note: "Pending — see HANDOFF.md for the trust to confirm or attach",
  },
  {
    label: "FCRA registration status",
    note: "Pending — confirmation requested from the trust",
  },
  {
    label: "Annual reports / audited financials",
    note: "Pending — scanned PDFs to be uploaded as a gallery once shared",
  },
  {
    label: "Auditor details",
    note: "Pending — to be added on confirmation from the trust",
  },
];

export default function TransparencyPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Trust · Governance &amp; Compliance"
        title={
          <>
            Transparency, governance &amp; <em>compliance</em>.
          </>
        }
        subtitle="What we can confirm publicly, what is in progress, and what the trust still needs to share before this page is final. We do not pretend to have documents we have not yet uploaded."
        meta={[
          { label: "Trust form", value: "Registered Trust" },
          { label: "Jurisdiction", value: "Government of Jharkhand" },
          { label: "Founded", value: site.founded },
        ]}
      />

      {/* Governance */}
      <Section>
        <SectionHead>
          <div>
            <Eyebrow>Governance</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Who runs SVANT.
            </SectionTitle>
          </div>
          <Aside>
            The Trust is a household-led non-profit; the trustees are the
            founders. No external advisory board is currently named publicly.
          </Aside>
        </SectionHead>

        <ul className="mt-4 grid gap-px border border-line bg-line sm:grid-cols-2">
          {[
            {
              t: "Rashmi Ranjan",
              role: "Trustee · Founder · CEO",
              body: "Founder of UDDAN. CEO of Sri Radha Baba Gaw Sewa Sansthan (separate NGO). NIF-DST GoI certified consultant. IIIT Kolkata (first batch, 2000). Recipient: Asian Education Award · Rotary YLA.",
            },
            {
              t: "Shalini Ranjan",
              role: "Co-founder · Head HR & CSR",
              body: "B.E., Rajiv Gandhi College of Engineering, Chandrapur. VSkills Certified HR Manager. Anchors CSR lead generation and corporate HR liaison.",
            },
          ].map((t) => (
            <li key={t.t} className="bg-paper p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-terracotta">
                {t.role}
              </p>
              <h3 className="mt-3 font-display text-[26px] font-normal text-ink">
                {t.t}
              </h3>
              <p className="mt-3 font-body text-[14px] leading-relaxed text-ink-soft">
                {t.body}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Registration & credentials */}
      <Section background="paper-warm">
        <SectionHead>
          <div>
            <Eyebrow>What we can confirm</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Registered. Documented. <em>Recommended</em>.
            </SectionTitle>
          </div>
        </SectionHead>

        <div className="mt-4 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              t: "Trust registration",
              b: "Registered under the Government of Jharkhand · August 2010. Original registered office: Bokaro Steel City.",
            },
            {
              t: "Registered Head Office",
              b: "Vill. Arara Garh, P.O. Dharhara, P.S. Hajipur Sadar, District Vaishali, Bihar — 844117. Since December 2016.",
            },
            {
              t: "Delhi Branch",
              b: "Block C6 B/71, Ground Floor, Janakpuri, New Delhi — 110058.",
            },
            {
              t: "NIF · DST Certified Consultant",
              b: "Founder Rashmi Ranjan certified by the National Innovation Foundation, Department of Science & Technology, Government of India.",
            },
            {
              t: "CBSE Head Office coordination",
              b: "Coordination on the Psychometric Test for Critical Thinking — rolled out to students, teachers and parents.",
            },
            {
              t: "UP & Delhi Govt. recommendation",
              b: "Recommended for schools and colleges in both states.",
            },
            {
              t: "World Bank Group certification (founder)",
              b: "Certificate of Accomplishment in Public Procurement (73.33%).",
            },
            {
              t: "Operating footprint",
              b: `Active across ${site.statesCovered} states; 9-city regional presence.`,
            },
            {
              t: "Asian Education Award (founder)",
              b: "Innovative Teacher of the Year — for UDDAN's outcomes across schools and colleges.",
            },
          ].map((row) => (
            <div key={row.t} className="bg-paper p-7">
              <h3 className="font-display text-[19px] font-normal text-ink">
                {row.t}
              </h3>
              <p className="mt-2 font-body text-[14px] leading-relaxed text-ink-soft">
                {row.b}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Pending */}
      <Section>
        <SectionHead>
          <div>
            <Eyebrow>What is still pending</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              We will not <em>fake the things we don&rsquo;t yet have</em>.
            </SectionTitle>
          </div>
          <Aside>
            These items will be added to this page as the trust shares them.
            Until then they appear here as a transparency notice — not as a
            claim.
          </Aside>
        </SectionHead>

        <ul className="mt-4 grid gap-px border border-line bg-line">
          {pendingItems.map((p) => (
            <li
              key={p.label}
              className="grid gap-2 bg-paper px-7 py-5 md:grid-cols-[1fr_240px] md:items-center"
            >
              <p className="font-body text-[15px] text-ink">{p.label}</p>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
                {p.note}
              </p>
            </li>
          ))}
        </ul>

        <Prose className="mt-12">
          <p>
            If you are a CSR officer, journalist, donor, or auditor needing any
            of the pending items above for due diligence — please reach out
            directly. The trust will share what is appropriate, and we will
            update this page once the documents are public.
          </p>
        </Prose>
      </Section>

      <CTABand
        eyebrow="Due diligence inquiries"
        title={
          <>
            We will share what we can, when we <em>can confirm it</em>.
          </>
        }
        subtitle="CSR officers, donors, journalists, and auditors — tell us what you need and we will route the request to the right trustee."
      />
    </main>
  );
}
