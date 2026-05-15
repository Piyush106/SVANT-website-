import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SectionHead } from "@/components/ui/Aside";
import { AwardsGrid } from "@/components/ui/AwardBadge";
import { awards } from "@/data/awards";

export function AwardsBand() {
  return (
    <Section>
      <SectionHead>
        <div>
          <Eyebrow>Recognition &amp; credentials</Eyebrow>
          <SectionTitle size="md" className="mt-3">
            What the system has <em>said</em> about us.
          </SectionTitle>
        </div>
      </SectionHead>

      <AwardsGrid awards={awards} className="mt-4" />
    </Section>
  );
}
