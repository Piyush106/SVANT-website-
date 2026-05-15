import type { AwardEntry } from "@/lib/types";
import { cn } from "@/lib/cn";

interface AwardBadgeProps {
  award: AwardEntry;
  icon?: React.ReactElement;
}

const defaultIcon = (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="16" cy="13" r="7" />
    <path d="M11 19 L9 28 L16 24 L23 28 L21 19" />
  </svg>
);

export function AwardBadge({ award, icon = defaultIcon }: AwardBadgeProps) {
  return (
    <div className={cn("h-full p-8")}>
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
        {award.category}
        {award.year && (
          <>
            <span aria-hidden="true" className="mx-1.5 opacity-50">
              ·
            </span>
            <span>{award.year}</span>
          </>
        )}
      </p>
      <span className="mt-4 inline-block size-8 text-maroon">{icon}</span>
      <h3 className="mt-4 font-display text-[18px] leading-[1.3] text-ink">
        {award.name}
      </h3>
      <p className="mt-2 font-body text-[13px] leading-relaxed text-mute">
        {award.issuer}
      </p>
    </div>
  );
}

interface AwardsGridProps {
  awards: AwardEntry[];
  className?: string;
}

export function AwardsGrid({ awards, className }: AwardsGridProps) {
  return (
    <div
      className={cn(
        "grid border-t border-ink",
        "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
        "[&>*]:border-b [&>*]:border-line [&>*]:border-r",
        "[&>*:last-child]:border-r-0",
        "lg:[&>*:nth-child(4n)]:border-r-0",
        "sm:max-lg:[&>*:nth-child(2n)]:border-r-0",
        className,
      )}
    >
      {awards.map((award) => (
        <AwardBadge key={award.name} award={award} />
      ))}
    </div>
  );
}
