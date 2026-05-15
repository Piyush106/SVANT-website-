import Link from "next/link";
import type { CaseStudy } from "@/lib/types";

interface CaseCardProps {
  study: CaseStudy;
  /** When true uses the dark/inverted treatment for the maroon-deep band. */
  inverted?: boolean;
}

/**
 * Case-study preview card. Used on the homepage `cases` band (dark/inverted)
 * and on the `/case-studies` listing page (light variant).
 */
export function CaseCard({ study, inverted = false }: CaseCardProps) {
  if (inverted) {
    return (
      <Link
        href={`/case-studies/${study.slug}`}
        className="group flex h-full flex-col border border-paper/15 bg-paper/5 p-9 transition-all duration-500 ease-editorial hover:border-gold-soft hover:bg-paper/10"
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold-soft">
          {study.category}
        </p>
        <h3 className="mt-6 font-display text-[26px] font-normal leading-[1.2] text-paper">
          {study.title}
        </h3>
        <p className="mt-4 flex-1 font-body text-[14px] leading-relaxed text-paper-warm/75">
          {study.meta}
        </p>
        <p className="mt-7 font-display text-[22px] text-gold-soft">
          {study.statValue}
        </p>
        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-paper-warm/60">
          {study.statLabel}
        </p>
        <span className="mt-7 inline-flex items-center gap-2 self-start border-b border-gold-soft pb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-paper">
          Read the case
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </span>
      </Link>
    );
  }

  return (
    <Link
      href={`/case-studies/${study.slug}`}
      className="group flex h-full flex-col border border-line bg-paper p-8 transition-all duration-500 ease-editorial hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(26,24,20,0.18)]"
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-terracotta">
        {study.category}
      </p>
      <h3 className="mt-5 font-display text-[24px] font-normal leading-[1.2] text-ink">
        {study.title}
      </h3>
      <p className="mt-4 flex-1 font-body text-[14px] leading-relaxed text-ink-soft">
        {study.meta}
      </p>
      <p className="mt-6 font-display text-[22px] text-maroon">{study.statValue}</p>
      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
        {study.statLabel}
      </p>
      <span className="mt-6 inline-flex items-center gap-2 self-start border-b border-ink pb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ink">
        Read the case
        <span
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:translate-x-1"
        >
          →
        </span>
      </span>
    </Link>
  );
}
