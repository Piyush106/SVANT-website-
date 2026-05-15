import Link from "next/link";
import type { Insight } from "@/lib/types";
import { cn } from "@/lib/cn";

interface InsightCardProps {
  insight: Insight;
}

/**
 * Blog/insight preview card. Two visual variants:
 *  - regular: paper background, maroon top border
 *  - feat: dark maroon background, paper text — used as the lead card
 */
export function InsightCard({ insight }: InsightCardProps) {
  const feat = insight.featured;
  return (
    <Link
      href={`/insights/${insight.slug}`}
      className={cn(
        "group flex h-full flex-col border-t-4 p-9 transition-all duration-500 ease-editorial",
        feat
          ? "bg-maroon text-paper border-t-gold hover:-translate-y-1"
          : "bg-paper border-t-maroon hover:-translate-y-1",
      )}
    >
      <p
        className={cn(
          "font-mono text-[10px] uppercase tracking-[0.22em]",
          feat ? "text-gold-soft" : "text-terracotta",
        )}
      >
        {insight.featured ? `Featured · ${insight.category}` : insight.category}
      </p>
      <h3
        className={cn(
          "mt-5 font-display font-normal leading-[1.25]",
          feat ? "text-paper text-[32px]" : "text-ink text-[24px]",
        )}
      >
        {insight.title}
      </h3>
      <p
        className={cn(
          "mt-4 flex-1 font-body text-[15px] leading-relaxed",
          feat ? "text-paper-warm/85" : "text-ink-soft",
        )}
      >
        {insight.excerpt}
      </p>
      <p
        className={cn(
          "mt-6 font-mono text-[11px] uppercase tracking-[0.15em]",
          feat ? "text-paper-warm/70" : "text-mute",
        )}
      >
        {insight.author ? `${insight.author} · ${insight.date}` : insight.date}
      </p>
    </Link>
  );
}
