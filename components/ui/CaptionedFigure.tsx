import Image from "next/image";
import { cn } from "@/lib/cn";

interface CaptionedFigureProps {
  src: string;
  alt: string;
  caption?: React.ReactNode;
  /** Italic editorial sub-caption (Fraunces). */
  pullquote?: React.ReactNode;
  attribution?: string;
  aspect?: "16/9" | "4/3" | "3/2" | "1/1" | "3/4";
  className?: string;
}

const aspectClass: Record<NonNullable<CaptionedFigureProps["aspect"]>, string> = {
  "16/9": "aspect-[16/9]",
  "4/3": "aspect-[4/3]",
  "3/2": "aspect-[3/2]",
  "1/1": "aspect-square",
  "3/4": "aspect-[3/4]",
};

/**
 * Single image with rich editorial caption — used inside long-form pages
 * (case studies, insights) to anchor a section with a photograph.
 */
export function CaptionedFigure({
  src,
  alt,
  caption,
  pullquote,
  attribution,
  aspect = "4/3",
  className,
}: CaptionedFigureProps) {
  return (
    <figure className={cn("", className)}>
      <div
        className={cn(
          "relative w-full overflow-hidden border border-line bg-paper-warm",
          aspectClass[aspect],
        )}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 800px, 100vw"
          className="object-cover"
          unoptimized
        />
      </div>
      {(caption || pullquote || attribution) && (
        <figcaption className="mt-4">
          {pullquote && (
            <p className="font-display text-[20px] italic leading-snug text-ink-soft">
              &ldquo;{pullquote}&rdquo;
            </p>
          )}
          {caption && (
            <p className="mt-2 font-body text-[14px] leading-relaxed text-ink-soft">
              {caption}
            </p>
          )}
          {attribution && (
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
              {attribution}
            </p>
          )}
        </figcaption>
      )}
    </figure>
  );
}
