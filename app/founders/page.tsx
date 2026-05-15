import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Aside, SectionHead } from "@/components/ui/Aside";
import { FounderProfile } from "@/components/ui/FounderProfile";
import { Prose } from "@/components/ui/Prose";
import { BookCard } from "@/components/ui/BookCard";
import { CTABand } from "@/components/sections/CTABand";
import { founders } from "@/data/founders";
import { books } from "@/data/books";

export const metadata: Metadata = pageMetadata({
  title: "Founders",
  description:
    "Rashmi Ranjan — Trustee, Founder UDDAN, Asian Education Award recipient, NIF-DST GoI certified consultant. Shalini Ranjan — Head HR & CSR. Full bios, credentials, books, awards.",
  path: "/founders",
});

const speakingEngagements = [
  {
    date: "2024 — 2025",
    title: "IIM Indore · French Day · Speaker",
    body: "Cultural-exchange address on Indian education and the change-management lens.",
  },
  {
    date: "2024 — 2025",
    title: "University of Denver, USA · Internationalisation Week",
    body: "Engagement on cross-border NGO/academic collaboration models.",
  },
  {
    date: "2023 — 2025",
    title: "Delhi Government · Business Blasters Programme",
    body: "Two consecutive years as Business Coach for Class 11 & 12 students — Certificate of Achievement awarded both years.",
  },
  {
    date: "2017 — 2024",
    title: "IICM Ranchi · Coal India · Project Management",
    body: "Recurring 3-day training delivered annually at the flagship Coal India training institute. Most recent: 4-6 March 2024.",
  },
  {
    date: "2013",
    title: "Times of India · World Humanitarian Day",
    body: "Invited panel participation at the India International Center, New Delhi, alongside Bhaiyyu Maharaj, Mrs. Meenakshi Lekhi, and Mr. S.D. Sharma (Resident Commissioner, Uttarakhand).",
  },
];

export default function FoundersPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="The Founders"
        title={
          <>
            Two trustees. <em>One household</em>. Fifteen years.
          </>
        }
        subtitle="Rashmi and Shalini Ranjan founded SVANT in August 2010 as a living tribute to Rashmi's parents. Below: the working record. Where photographs are not yet shared on the public site, the founders display as typographic initials."
        meta={[
          { label: "Trustees", value: "Rashmi Ranjan · Shalini Ranjan" },
          { label: "Founded", value: "August 2010" },
          { label: "Office", value: "Gorakhpur, UP" },
        ]}
      />

      {/* The two founders side-by-side */}
      <Section rhythm="loose">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          {founders.map((f) => (
            <FounderProfile key={f.slug} founder={f} />
          ))}
        </div>
      </Section>

      {/* Founder books */}
      <Section background="paper-warm">
        <SectionHead>
          <div>
            <Eyebrow>Founder · Published Books</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Two books. <em>One thesis</em>: change is a skill.
            </SectionTitle>
          </div>
          <Aside>
            Both titles published in 2017 on Amazon Kindle. Read free with
            Kindle Unlimited.
          </Aside>
        </SectionHead>

        <div className="mt-4 grid gap-14 md:gap-20">
          {books.map((book) => (
            <BookCard key={book.slug} book={book} />
          ))}
        </div>
      </Section>

      {/* Public engagements */}
      <Section>
        <SectionHead>
          <div>
            <Eyebrow>Selected public engagements</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Where the founder has <em>shown up</em>.
            </SectionTitle>
          </div>
          <Aside>
            A representative slice from the founder&rsquo;s training record —
            recurring PSU engagements at the top, single-occasion appearances
            below.
          </Aside>
        </SectionHead>

        <ol className="mt-4 grid gap-px border border-line bg-line">
          {speakingEngagements.map((e, i) => (
            <li
              key={`${e.date}-${i}`}
              className="grid gap-3 bg-paper px-6 py-7 md:grid-cols-[160px_1fr_2fr] md:items-baseline"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-maroon">
                {e.date}
              </p>
              <h3 className="font-display text-[20px] font-normal leading-tight text-ink">
                {e.title}
              </h3>
              <p className="font-body text-[15px] leading-relaxed text-ink-soft">
                {e.body}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Why this matters — rare longer-form note */}
      <Section background="paper-warm">
        <div className="grid gap-12 md:grid-cols-[1fr_1.5fr] md:gap-20">
          <div>
            <Eyebrow>A note from the founders</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              The reason the work is named for our parents.
            </SectionTitle>
          </div>
          <Prose lead>
            <p>
              When we registered the Trust in August 2010, we did not name it
              after ourselves. We named it after my parents — Mr. Surya Nandan
              Sinha and Mrs. Veena Sinha — because the values we wanted to
              propagate were values we had inherited, not invented.
            </p>
            <p>
              In the years since, the Trust has changed shape several times:
              from a campus-audit programme in 2012, to a humanitarian-day
              participant in 2013, to a behaviour-change company at the heart of
              Coal India&rsquo;s training stack since 2017, to a CBSE
              coordinator on critical thinking, to a senior-talent placement
              partner serving WealthTech and OTT clients in 2024-2026.
            </p>
            <p>
              The work has compounded. The intent — that education is a right;
              that women&rsquo;s lives matter materially; that environment and
              dairy are interlinked — has not.
            </p>
          </Prose>
        </div>
      </Section>

      <CTABand
        eyebrow="Talk to the founders"
        title={
          <>
            Three calls. One <em>workshop</em>. Lasting change.
          </>
        }
        subtitle="Speaking engagements, partnership inquiries, press requests — every conversation begins on the contact page."
      />
    </main>
  );
}
