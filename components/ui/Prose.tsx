import { cn } from "@/lib/cn";

interface ProseProps {
  children: React.ReactNode;
  className?: string;
  /** Use the inverted (paper on dark) palette. */
  inverted?: boolean;
  /** Larger leading paragraph treatment. */
  lead?: boolean;
}

/**
 * Long-form editorial prose container with sensible defaults for serif body
 * text, paragraph spacing, links, and inline emphasis.
 *
 * Wrap raw markdown-ish HTML or hand-authored JSX with this wrapper.
 */
export function Prose({
  children,
  className,
  inverted = false,
  lead = false,
}: ProseProps) {
  return (
    <div
      className={cn(
        "font-body leading-relaxed",
        lead ? "text-lg md:text-xl" : "text-base md:text-[17px]",
        inverted ? "text-paper-warm" : "text-ink/85",
        "[&_p]:mb-5 last:[&_p]:mb-0",
        "[&_p+p]:mt-0",
        "[&_a]:underline [&_a]:underline-offset-4",
        inverted
          ? "[&_a]:text-gold-soft hover:[&_a]:text-paper"
          : "[&_a]:text-maroon hover:[&_a]:text-terracotta",
        "[&_strong]:font-medium",
        inverted ? "[&_strong]:text-paper" : "[&_strong]:text-ink",
        "[&_em]:italic",
        inverted ? "[&_em]:text-gold-soft" : "[&_em]:text-maroon",
        "[&_ul]:my-5 [&_ul]:list-none [&_ul]:space-y-2 [&_ul]:pl-0",
        "[&_ul_li]:relative [&_ul_li]:pl-6",
        "[&_ul_li::before]:absolute [&_ul_li::before]:left-0",
        "[&_ul_li]:before:content-['—'] [&_ul_li]:before:absolute",
        inverted
          ? "[&_ul_li]:before:text-gold-soft"
          : "[&_ul_li]:before:text-terracotta",
        "[&_h3]:mt-10 [&_h3]:mb-3 [&_h3]:font-display [&_h3]:text-2xl [&_h3]:font-normal",
        inverted ? "[&_h3]:text-paper" : "[&_h3]:text-ink",
        "[&_blockquote]:my-7 [&_blockquote]:border-l-2 [&_blockquote]:pl-5 [&_blockquote]:font-display [&_blockquote]:italic [&_blockquote]:text-xl",
        inverted
          ? "[&_blockquote]:border-gold-soft [&_blockquote]:text-paper-warm"
          : "[&_blockquote]:border-terracotta [&_blockquote]:text-ink-soft",
        className,
      )}
    >
      {children}
    </div>
  );
}
