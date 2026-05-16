import Image from "next/image";
import { cn } from "@/lib/cn";

interface HeroBannerProps {
  src: string;
  alt: string;
  /** Editorial caption shown beneath the image (mono uppercase). */
  caption?: string;
  /** Secondary credit / metadata line. */
  meta?: string;
  /** Aspect ratio. Default 21/9 (wide cinema). */
  aspect?: "21/9" | "16/9" | "4/3" | "3/2";
  /** Apply a paper-toned tint over the image for editorial feel. */
  tinted?: boolean;
  /** Object-fit / focus point. */
  focus?: "center" | "top" | "bottom";
  className?: string;
  /** Priority load — set true for above-the-fold images. */
  priority?: boolean;
}

const aspectClass: Record<NonNullable<HeroBannerProps["aspect"]>, string> = {
  "21/9": "aspect-[21/9]",
  "16/9": "aspect-[16/9]",
  "4/3": "aspect-[4/3]",
  "3/2": "aspect-[3/2]",
};

const focusClass: Record<NonNullable<HeroBannerProps["focus"]>, string> = {
  center: "object-center",
  top: "object-top",
  bottom: "object-bottom",
};

/**
 * Page-section hero banner — wide image with optional editorial caption.
 * Drop directly inside a Section, or inside a Container, or at the top of a
 * page right after the PageHero for a strong photographic opening.
 */
export function HeroBanner({
  src,
  alt,
  caption,
  meta,
  aspect = "21/9",
  tinted = false,
  focus = "center",
  className,
  priority = false,
}: HeroBannerProps) {
  return (
    <figure className={cn("relative w-full", className)}>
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
          sizes="(min-width: 1400px) 1400px, 100vw"
          className={cn(
            "object-cover transition-transform duration-700 ease-editorial",
            focusClass[focus],
          )}
          priority={priority}
          unoptimized
        />
        {tinted && (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent mix-blend-multiply"
          />
        )}
      </div>
      {(caption || meta) && (
        <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
          {caption && <span className="text-ink-soft">{caption}</span>}
          {meta && <span>{meta}</span>}
        </figcaption>
      )}
    </figure>
  );
}
