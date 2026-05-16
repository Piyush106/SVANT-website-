import Image from "next/image";
import { cn } from "@/lib/cn";

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption?: string;
  /** Tall portrait (3:4). Default landscape (4:3). */
  portrait?: boolean;
  /** Spans 2 columns at lg+. Use sparingly for editorial pacing. */
  wide?: boolean;
}

interface PhotoGalleryProps {
  photos: GalleryPhoto[];
  className?: string;
  /** Background tone behind the gallery. */
  tone?: "paper" | "paper-warm";
}

/**
 * Editorial masonry-ish photo grid. Mixes portrait/landscape and one wide
 * slot for rhythm. Renders 2 columns on mobile, 3 on md, 4 on lg+.
 */
export function PhotoGallery({
  photos,
  className,
  tone = "paper",
}: PhotoGalleryProps) {
  return (
    <ul
      className={cn(
        "grid auto-rows-[120px] gap-3 sm:auto-rows-[160px] sm:gap-4 md:auto-rows-[180px] lg:auto-rows-[200px]",
        "grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
        className,
      )}
    >
      {photos.map((p, i) => {
        // Row-span and col-span calculated from variant
        const rowSpan = p.portrait ? "row-span-2" : "row-span-1";
        const colSpan = p.wide ? "lg:col-span-2" : "col-span-1";
        return (
          <li
            key={`${p.src}-${i}`}
            className={cn(
              "group relative",
              rowSpan,
              colSpan,
            )}
          >
            <div
              className={cn(
                "relative h-full w-full overflow-hidden border border-line",
                tone === "paper-warm" ? "bg-paper-shadow" : "bg-paper-warm",
              )}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                unoptimized
              />
              {p.caption && (
                <div
                  className={cn(
                    "absolute inset-x-0 bottom-0 flex translate-y-1 items-end",
                    "bg-gradient-to-t from-ink/85 via-ink/30 to-transparent p-3 pt-10",
                    "opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-hover:translate-y-0",
                  )}
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper">
                    {p.caption}
                  </p>
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
