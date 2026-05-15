import { cn } from "@/lib/cn";

type Size = "sm" | "md" | "lg" | "xl";

interface SectionTitleProps {
  children: React.ReactNode;
  size?: Size;
  /** Use the inverted (paper-on-dark) palette. */
  inverted?: boolean;
  /** Accent colour for the `<em>` italic. Defaults to maroon (or gold-soft when inverted). */
  accent?: "maroon" | "terracotta" | "sage" | "dusk" | "gold-soft";
  className?: string;
  as?: "h1" | "h2" | "h3";
}

const sizeClass: Record<Size, string> = {
  sm: "text-2xl md:text-3xl",
  md: "text-display-md",
  lg: "text-display-lg",
  xl: "text-display-xl",
};

const accentClass: Record<NonNullable<SectionTitleProps["accent"]>, string> = {
  maroon: "[&_em]:text-maroon",
  terracotta: "[&_em]:text-terracotta",
  sage: "[&_em]:text-sage",
  dusk: "[&_em]:text-dusk",
  "gold-soft": "[&_em]:text-gold-soft",
};

/**
 * Editorial display headline with italic-accent slot.
 *
 *   <SectionTitle>Three living <em>initiatives</em>.</SectionTitle>
 *   <SectionTitle size="xl" inverted accent="gold-soft">
 *     Fifteen years. <em>One million conversations.</em>
 *   </SectionTitle>
 */
export function SectionTitle({
  children,
  size = "md",
  inverted = false,
  accent,
  className,
  as: Tag = "h2",
}: SectionTitleProps) {
  const resolvedAccent = accent ?? (inverted ? "gold-soft" : "maroon");
  return (
    <Tag
      className={cn(
        "max-w-3xl font-display font-light leading-[1.05] tracking-tight",
        sizeClass[size],
        inverted ? "text-paper" : "text-ink",
        accentClass[resolvedAccent],
        "[&_em]:font-normal [&_em]:italic",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
