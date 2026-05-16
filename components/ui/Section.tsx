import { cn } from "@/lib/cn";

export type SectionBackground =
  | "paper"
  | "paper-warm"
  | "paper-shadow"
  | "ink"
  | "maroon-deep";

export type SectionRhythm = "tight" | "normal" | "loose";

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  background?: SectionBackground;
  rhythm?: SectionRhythm;
  /** Suppresses the inner Container; pass children that handle their own width. */
  bare?: boolean;
  className?: string;
  /** Renders a subtle background-fade behind the section (used for dark sections in the mockup). */
  withGlow?: boolean;
}

const bgClass: Record<SectionBackground, string> = {
  paper: "bg-paper text-ink",
  "paper-warm": "bg-paper-warm text-ink",
  "paper-shadow": "bg-paper-shadow text-ink",
  ink: "bg-ink text-paper",
  "maroon-deep": "bg-maroon-deep text-paper",
};

const rhythmClass: Record<SectionRhythm, string> = {
  tight: "py-10 md:py-14",
  normal: "py-14 md:py-20",
  loose: "py-18 md:py-24",
};

/**
 * Editorial section wrapper. Establishes vertical rhythm, optional background
 * colour, and (by default) wraps children in a Container.
 */
export function Section({
  children,
  id,
  background = "paper",
  rhythm = "normal",
  bare = false,
  className,
  withGlow = false,
}: SectionProps) {
  const isDark = background === "ink" || background === "maroon-deep";
  return (
    <section
      id={id}
      className={cn(
        "relative",
        bgClass[background],
        rhythmClass[rhythm],
        isDark && "overflow-hidden",
        className,
      )}
    >
      {withGlow && isDark && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[200px] -top-[200px] size-[600px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(196, 77, 43, 0.15) 0%, transparent 70%)",
          }}
        />
      )}
      {bare ? (
        children
      ) : (
        <div className="relative mx-auto max-w-site px-4 md:px-8">
          {children}
        </div>
      )}
    </section>
  );
}
