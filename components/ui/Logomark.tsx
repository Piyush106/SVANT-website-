import { cn } from "@/lib/cn";

interface LogomarkProps {
  /** Square dimension in px. */
  size?: number;
  /**
   * - `default` — maroon stroke, terracotta core (header).
   * - `gold` — gold-soft stroke, terracotta core (footer / dark backgrounds).
   * - `ink` — ink stroke, paper core (monochrome usage).
   */
  variant?: "default" | "gold" | "ink";
  className?: string;
}

/**
 * SVANT logomark — Sun + Veena (string instrument) — references the founders'
 * parents, Mr. Surya Nandan Sinha and Mrs. Veena Sinha. Extracted from the
 * reference design mockup.
 */
export function Logomark({
  size = 44,
  variant = "default",
  className,
}: LogomarkProps) {
  const stroke =
    variant === "gold" ? "#c89b3d" : variant === "ink" ? "#1a1814" : "#5a1f1a";
  const core =
    variant === "ink" ? "#faf6ee" : "#c44d2b";
  const strings =
    variant === "gold" ? "#1a1814" : variant === "ink" ? "#1a1814" : "#faf6ee";

  return (
    <svg
      viewBox="0 0 44 44"
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
    >
      {/* Outer ring */}
      <circle
        cx="22"
        cy="22"
        r="20"
        fill="none"
        stroke={stroke}
        strokeWidth="1.5"
      />
      {/* Sun rays (eight cardinal + ordinal) */}
      <g stroke={stroke} strokeWidth="1.2" strokeLinecap="round">
        <line x1="22" y1="4" x2="22" y2="9" />
        <line x1="22" y1="35" x2="22" y2="40" />
        <line x1="4" y1="22" x2="9" y2="22" />
        <line x1="35" y1="22" x2="40" y2="22" />
        <line x1="9.5" y1="9.5" x2="13" y2="13" />
        <line x1="31" y1="31" x2="34.5" y2="34.5" />
        <line x1="34.5" y1="9.5" x2="31" y2="13" />
        <line x1="13" y1="31" x2="9.5" y2="34.5" />
      </g>
      {/* Sun core */}
      <circle cx="22" cy="22" r="10" fill={core} />
      {/* Veena strings (three) */}
      <g stroke={strings} strokeWidth="0.8" opacity="0.85">
        <line x1="19" y1="14" x2="19" y2="30" />
        <line x1="22" y1="14" x2="22" y2="30" />
        <line x1="25" y1="14" x2="25" y2="30" />
      </g>
    </svg>
  );
}

interface WordmarkProps {
  /** Use the footer/inverted palette. */
  inverted?: boolean;
  /** Hide the "SVANT India · since 2010" sub-label. */
  withoutSub?: boolean;
  className?: string;
}

/**
 * Logomark + name lock-up used in nav and footer.
 */
export function BrandLockup({
  inverted = false,
  withoutSub = false,
  className,
}: WordmarkProps) {
  return (
    <span className={cn("inline-flex items-center gap-3.5", className)}>
      <Logomark variant={inverted ? "gold" : "default"} size={44} />
      <span className="leading-tight">
        <span
          className={cn(
            "block font-display text-base font-medium tracking-tight",
            inverted ? "text-paper" : "text-ink",
          )}
        >
          Surya Veena Adarsh Niketan Trust
        </span>
        {!withoutSub && (
          <span
            className={cn(
              "mt-1 block font-mono text-[10px] uppercase tracking-[0.2em]",
              inverted ? "text-gold-soft" : "text-mute",
            )}
          >
            SVANT India · since 2010
          </span>
        )}
      </span>
    </span>
  );
}
