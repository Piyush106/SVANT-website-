import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Aside, SectionHead } from "@/components/ui/Aside";
import { Badge } from "@/components/ui/Badge";
import { CTABand } from "@/components/sections/CTABand";
import { roles } from "@/data/careers";

export const metadata: Metadata = pageMetadata({
  title: "Careers & Internships",
  description:
    "Senior management roles (placed via iimjobs since 2024) and paid internships across UDDAN delivery and UTTHAN field research. Two senior roles currently live: GM Business Strategy (WealthTech, Gurugram) and Head Content & Programming (Audio/OTT, Mumbai).",
  path: "/careers",
});

const leadership = roles.filter((r) => r.kind === "leadership");
const internships = roles.filter((r) => r.kind === "internship");

function RoleRow({ role }: { role: (typeof roles)[number] }) {
  return (
    <li className="grid gap-2 bg-paper px-7 py-7 transition-colors duration-300 hover:bg-paper-warm md:grid-cols-[1.5fr_1fr_180px_auto] md:items-center">
      <div>
        <Link
          href={`/careers/${role.slug}`}
          className="block font-display text-[22px] font-normal leading-tight text-ink hover:text-terracotta"
        >
          {role.title}
        </Link>
        <p className="mt-1 font-body text-[14px] text-ink-soft">
          {role.summary}
        </p>
      </div>
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute md:self-start md:mt-1">
        {role.function}
      </p>
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink md:self-start md:mt-1">
        {role.location}
        <span aria-hidden="true" className="mx-1.5 text-mute">·</span>
        {role.experience}
      </p>
      <div className="flex items-center gap-3 md:self-start md:mt-1">
        {role.status === "active" && <Badge variant="maroon">Open</Badge>}
        {role.status === "rolling" && (
          <Badge variant="outline">Rolling</Badge>
        )}
        <Link
          href={`/careers/${role.slug}`}
          className="inline-flex items-center gap-2 border-b border-ink pb-0.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink transition-colors hover:border-terracotta hover:text-terracotta"
        >
          Open
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </li>
  );
}

export default function CareersPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Careers · Internships · Talent"
        title={
          <>
            Two lines of <em>open work</em>.
          </>
        }
        subtitle="SVANT runs both the non-profit programmes and a small senior-talent placement arm that has been active on iimjobs since 2024. Open roles below — senior leadership at the top, rolling paid internships below."
        meta={[
          { label: "Open senior roles", value: `${leadership.length}` },
          { label: "Rolling internships", value: `${internships.length}` },
          { label: "Recruitment channel", value: "iimjobs.com (senior) · direct (internships)" },
        ]}
      />

      <Section>
        <SectionHead>
          <div>
            <Eyebrow>Open senior roles</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Senior leadership — <em>placed by SVANT</em>.
            </SectionTitle>
          </div>
          <Aside>
            SVANT is the executive-search partner for these mandates. The
            hiring institution is named during the interview process.
          </Aside>
        </SectionHead>

        <ul className="mt-4 grid gap-px border border-line bg-line">
          {leadership.map((r) => (
            <RoleRow key={r.slug} role={r} />
          ))}
        </ul>
      </Section>

      <Section background="paper-warm">
        <SectionHead>
          <div>
            <Eyebrow>Paid internships · rolling intake</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Internships inside <em>UDDAN and UTTHAN delivery</em>.
            </SectionTitle>
          </div>
          <Aside>
            Most past interns came in through reference; the work suits curious
            undergrads, social-science researchers, and recently-graduated
            generalists.
          </Aside>
        </SectionHead>

        <ul className="mt-4 grid gap-px border border-line bg-line">
          {internships.map((r) => (
            <RoleRow key={r.slug} role={r} />
          ))}
        </ul>
      </Section>

      <CTABand
        eyebrow="Don't see your role here?"
        title={
          <>
            Send us your <em>profile anyway</em>.
          </>
        }
        subtitle="SVANT's mandates rotate. If your profile fits the kind of work the Trust does, we may surface a future role faster than the listings do."
      />
    </main>
  );
}
