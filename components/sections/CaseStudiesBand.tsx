import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Aside, SectionHead } from "@/components/ui/Aside";
import { CaseCard } from "@/components/ui/CaseCard";
import { caseStudies } from "@/data/cases";
import { caseCardThumbnails } from "@/data/photos";

export function CaseStudiesBand() {
  return (
    <Section
      id="cases"
      background="maroon-deep"
      rhythm="loose"
      withGlow
    >
      <SectionHead>
        <div>
          <Eyebrow inverted>In the field</Eyebrow>
          <SectionTitle
            size="md"
            inverted
            accent="gold-soft"
            className="mt-3"
          >
            Six stories from the <em>workshop floor</em>.
          </SectionTitle>
        </div>
        <Aside inverted>
          Documented outcomes from SVANT engagements between 2017 and 2025. Each
          links to a long-form case file.
        </Aside>
      </SectionHead>

      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {caseStudies.map((c) => {
          const thumb = caseCardThumbnails[c.slug];
          return (
            <CaseCard
              key={c.slug}
              study={c}
              inverted
              imageSrc={thumb?.src}
              imageAlt={thumb?.alt}
            />
          );
        })}
      </div>
    </Section>
  );
}
