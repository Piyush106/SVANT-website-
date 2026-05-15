import { cn } from "@/lib/cn";

interface EyebrowProps {
  children: React.ReactNode;
  /** Render with the gold-soft colour palette for dark sections. */
  inverted?: boolean;
  /** Prepend a short horizontal rule (mockup hero variant). */
  withRule?: boolean;
  className?: string;
  as?: "div" | "p" | "span";
}

/**
 * Editorial eyebrow: mono uppercase tag that introduces a section.
 *
 *   <Eyebrow>By the numbers</Eyebrow>
 *   <Eyebrow withRule>Change Management · For All</Eyebrow>
 *   <Eyebrow inverted>Inside the dark band</Eyebrow>
 */
export function Eyebrow({
  children,
  inverted = false,
  withRule = false,
  className,
  as: Tag = "div",
}: EyebrowProps) {
  return (
    <Tag
      className={cn(
        "inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-eyebrow",
        inverted ? "text-gold-soft" : "text-maroon",
        className,
      )}
    >
      {withRule && (
        <span
          aria-hidden="true"
          className={cn(
            "inline-block h-px w-8",
            inverted ? "bg-gold-soft" : "bg-maroon",
          )}
        />
      )}
      <span>{children}</span>
    </Tag>
  );
}
