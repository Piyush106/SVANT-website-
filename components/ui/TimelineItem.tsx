import type { TimelineEntry } from "@/lib/types";
import { cn } from "@/lib/cn";

interface TimelineItemProps {
  entry: TimelineEntry;
}

export function TimelineItem({ entry }: TimelineItemProps) {
  return (
    <li className="relative pb-14">
      <span
        aria-hidden="true"
        className={cn(
          "absolute -left-[34px] top-3 block size-3 rounded-full border-[1.5px]",
          entry.active
            ? "border-terracotta bg-terracotta"
            : "border-maroon bg-paper",
        )}
      />
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-maroon">
        {entry.date}
      </p>
      <h3 className="mt-2 font-display text-[24px] font-normal leading-[1.3] text-ink">
        {entry.title}
      </h3>
      <p className="mt-2 max-w-3xl font-body text-[15px] leading-relaxed text-ink-soft">
        {entry.description}
      </p>
    </li>
  );
}

interface TimelineTrackProps {
  entries: TimelineEntry[];
  className?: string;
}

/**
 * Vertical timeline with the central rule + dots.
 */
export function TimelineTrack({ entries, className }: TimelineTrackProps) {
  return (
    <ol
      className={cn(
        "relative list-none pl-7",
        "before:absolute before:left-0 before:top-2 before:bottom-2 before:w-px before:bg-ink",
        className,
      )}
    >
      {entries.map((entry, i) => (
        <TimelineItem key={`${entry.date}-${i}`} entry={entry} />
      ))}
    </ol>
  );
}
