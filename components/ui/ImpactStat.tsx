import type { ImpactStat as ImpactStatModel } from "@/lib/types";
import { cn } from "@/lib/cn";

interface ImpactStatProps {
  stat: ImpactStatModel;
  className?: string;
  /** Use the dark/ink variant (homepage Impact section). */
  inverted?: boolean;
}

/**
 * Single impact metric. Every rendered statistic carries a `data-source`
 * attribute so the source is visible in the HTML for auditing — see Section 3.1
 * of CLAUDE_CODE_PROMPT.md.
 */
export function ImpactStat({
  stat,
  className,
  inverted = false,
}: ImpactStatProps) {
  // Parse the value to detect a trailing `+` plus tone.
  const match = stat.value.match(/^([\d,]+)([+]?)$/);
  const numberPart = match?.[1] ?? stat.value;
  const plus = match?.[2] ?? "";

  return (
    <div
      data-source={stat.source}
      className={cn(
        "px-6 py-10 md:px-8 md:py-12",
        inverted ? "text-paper" : "text-ink",
        className,
      )}
    >
      <div
        className={cn(
          "font-display text-[clamp(48px,5vw,80px)] font-light leading-none tracking-[-0.03em]",
          inverted ? "text-paper" : "text-ink",
        )}
      >
        <span>{numberPart}</span>
        {plus && (
          <span
            className={cn(
              "font-normal",
              inverted ? "text-gold-soft" : "text-terracotta",
            )}
          >
            {plus}
          </span>
        )}
        {stat.unit && (
          <span
            className={cn(
              "ml-1 align-top text-[0.55em] opacity-70",
              inverted ? "text-paper-warm" : "text-mute",
            )}
          >
            {stat.unit}
          </span>
        )}
      </div>
      <div
        className={cn(
          "mt-3 font-mono text-[11px] uppercase tracking-[0.18em]",
          inverted ? "text-paper-warm/70" : "text-mute",
        )}
      >
        {stat.label}
      </div>
      <div
        className={cn(
          "mt-3 font-body text-[13px] leading-relaxed",
          inverted ? "text-paper-warm/55" : "text-ink-soft/80",
        )}
      >
        {stat.note}
      </div>
    </div>
  );
}
