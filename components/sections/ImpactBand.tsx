import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Aside, SectionHead } from "@/components/ui/Aside";
import { ImpactStat } from "@/components/ui/ImpactStat";
import type { ImpactStat as ImpactStatModel } from "@/lib/types";
import { cn } from "@/lib/cn";

interface ImpactBandProps {
  stats: ImpactStatModel[];
  eyebrow?: string;
  title?: React.ReactNode;
  aside?: React.ReactNode;
  /** Use the light variant — defaults to dark/ink (mockup homepage). */
  light?: boolean;
  id?: string;
}

export function ImpactBand({
  stats,
  eyebrow = "By the numbers",
  title,
  aside,
  light = false,
  id,
}: ImpactBandProps) {
  return (
    <Section
      id={id}
      background={light ? "paper" : "ink"}
      rhythm="loose"
      withGlow={!light}
    >
      <SectionHead>
        <div>
          <Eyebrow inverted={!light}>{eyebrow}</Eyebrow>
          <SectionTitle
            size="md"
            inverted={!light}
            accent={light ? "maroon" : "gold-soft"}
            className="mt-3"
          >
            {title ?? (
              <>
                Fifteen years. <em>One million conversations.</em> Counting.
              </>
            )}
          </SectionTitle>
        </div>
        <Aside inverted={!light}>
          {aside ??
            "Every number below is drawn from documented engagements between 2010 and 2026 — across PSUs, government bodies, schools, colleges, rural blocks and corporate plants."}
        </Aside>
      </SectionHead>

      <div
        className={cn(
          "mt-6 grid border-t",
          light ? "border-line" : "border-paper/15",
          "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
          "[&>*]:border-b [&>*]:border-r",
          light ? "[&>*]:border-line" : "[&>*]:border-paper/15",
          "[&>*:nth-child(4n)]:border-r-0",
          "sm:max-lg:[&>*:nth-child(2n)]:border-r-0",
        )}
      >
        {stats.map((stat) => (
          <ImpactStat key={stat.label} stat={stat} inverted={!light} />
        ))}
      </div>
    </Section>
  );
}
