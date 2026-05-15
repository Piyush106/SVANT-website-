import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Aside, SectionHead } from "@/components/ui/Aside";
import { InsightCard } from "@/components/ui/InsightCard";
import { CTABand } from "@/components/sections/CTABand";
import { insights } from "@/data/insights";

export const metadata: Metadata = pageMetadata({
  title: "Insights & Research",
  description:
    "Long-form essays, research notes and case reflections from the SVANT desk. Migrated and continuing from the blogspot archive — covers UDDAN methodology, UTTHAN women's health research (rice bran oil, arsenic in water), and PEHCHAN environmental research (bio-diesel from yeast).",
  path: "/insights",
});

const featured = insights.find((i) => i.featured);
const rest = insights.filter((i) => !i.featured);

export default function InsightsPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Insights & research"
        title={
          <>
            Long-form writing from the <em>SVANT desk</em>.
          </>
        }
        subtitle="Founder essays · research papers from UTTHAN and PEHCHAN · case reflections · public-engagement notes. Eight pieces selected from the live svantindia.blogspot.com archive (2011-2020); more migrating over time."
        meta={[
          { label: "Pieces published", value: `${insights.length}` },
          { label: "Lead authors", value: "Rashmi Ranjan · Dr. R.B. Dubey" },
          { label: "Earliest archive", value: "Feb 2013" },
        ]}
      />

      {featured && (
        <Section>
          <SectionHead>
            <div>
              <Eyebrow>Featured</Eyebrow>
              <SectionTitle size="md" className="mt-3">
                The piece that <em>defined</em> what comes after.
              </SectionTitle>
            </div>
            <Aside>
              The founder&rsquo;s October 2017 essay — the public manifesto for
              why UDDAN exists.
            </Aside>
          </SectionHead>
          <div className="mt-4">
            <InsightCard insight={featured} />
          </div>
        </Section>
      )}

      <Section background="paper-warm">
        <SectionHead>
          <div>
            <Eyebrow>All insights</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Sorted by <em>recency</em>.
            </SectionTitle>
          </div>
        </SectionHead>

        <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((insight) => (
            <InsightCard key={insight.slug} insight={insight} />
          ))}
        </div>
      </Section>

      <CTABand
        eyebrow="Read SVANT's full archive"
        title={
          <>
            Thirty-plus posts on the <em>blogspot archive</em>.
          </>
        }
        subtitle="The full 2011-2020 archive lives at svantindia.blogspot.com. Selected pieces are being migrated to this site one at a time — anything not yet here is one click away."
        primary={{
          label: "Read the blogspot archive",
          href: "https://svantindia.blogspot.com",
        }}
        secondary={{ label: "Contact the editorial desk", href: "/contact" }}
      />
    </main>
  );
}
