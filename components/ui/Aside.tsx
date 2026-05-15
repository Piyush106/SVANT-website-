import { cn } from "@/lib/cn";

interface AsideProps {
  children: React.ReactNode;
  inverted?: boolean;
  className?: string;
}

/**
 * Right-side note column that sits beside a SectionTitle.
 * Used to add a 1-2 sentence editorial gloss to a section.
 */
export function Aside({ children, inverted = false, className }: AsideProps) {
  return (
    <p
      className={cn(
        "max-w-sm font-body text-base leading-relaxed",
        inverted ? "text-paper-warm/75" : "text-ink-soft",
        className,
      )}
    >
      {children}
    </p>
  );
}

interface SectionHeadProps {
  children: React.ReactNode;
  className?: string;
  /** Vertically align the eyebrow/title with the aside on the baseline. */
  align?: "baseline" | "end";
}

/**
 * Standard "title left, aside right" header layout used at the top of every
 * editorial section in the mockup.
 *
 *   <SectionHead>
 *     <div>
 *       <Eyebrow>Start where you stand</Eyebrow>
 *       <SectionTitle>Who are <em>you</em>?</SectionTitle>
 *     </div>
 *     <Aside>SVANT serves four primary audiences…</Aside>
 *   </SectionHead>
 */
export function SectionHead({
  children,
  className,
  align = "baseline",
}: SectionHeadProps) {
  return (
    <div
      className={cn(
        "mb-12 flex flex-wrap justify-between gap-x-16 gap-y-6 md:mb-16",
        align === "baseline" ? "items-baseline" : "items-end",
        className,
      )}
    >
      {children}
    </div>
  );
}
