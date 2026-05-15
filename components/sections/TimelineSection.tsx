import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SectionHead } from "@/components/ui/Aside";
import { TimelineTrack } from "@/components/ui/TimelineItem";
import type { TimelineEntry } from "@/lib/types";

interface TimelineSectionProps {
  entries: TimelineEntry[];
  eyebrow?: string;
  title?: React.ReactNode;
}

export function TimelineSection({
  entries,
  eyebrow = "A working chronology",
  title,
}: TimelineSectionProps) {
  return (
    <Section background="paper-warm">
      <SectionHead>
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <SectionTitle size="md" className="mt-3">
            {title ?? (
              <>
                Fifteen years, in <em>seven moments</em>.
              </>
            )}
          </SectionTitle>
        </div>
      </SectionHead>
      <TimelineTrack entries={entries} className="mt-10" />
    </Section>
  );
}
