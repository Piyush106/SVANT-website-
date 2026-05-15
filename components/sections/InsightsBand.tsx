import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Aside, SectionHead } from "@/components/ui/Aside";
import { InsightCard } from "@/components/ui/InsightCard";
import { insights } from "@/data/insights";

interface InsightsBandProps {
  /** How many insight cards to show (default 6). */
  limit?: number;
}

export function InsightsBand({ limit = 6 }: InsightsBandProps) {
  const items = insights.slice(0, limit);
  return (
    <Section id="insights" background="paper-warm">
      <SectionHead>
        <div>
          <Eyebrow>Insights &amp; research</Eyebrow>
          <SectionTitle size="md" className="mt-3">
            Long-form writing from the <em>SVANT desk</em>.
          </SectionTitle>
        </div>
        <Aside>
          Selected essays, research notes and case reflections — migrated from{" "}
          svantindia.blogspot.com (2011-2020 archive).
        </Aside>
      </SectionHead>

      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((insight) => (
          <InsightCard key={insight.slug} insight={insight} />
        ))}
      </div>
    </Section>
  );
}
