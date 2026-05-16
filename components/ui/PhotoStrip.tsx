import Image from "next/image";
import { cn } from "@/lib/cn";

export interface StripPhoto {
  src: string;
  alt: string;
  caption?: string;
}

interface PhotoStripProps {
  photos: StripPhoto[];
  className?: string;
  /** Tighter aspect ratio (good for densely packed strips). */
  aspect?: "3/4" | "4/3" | "1/1";
  /** Number of visible columns at lg+ (default 4). */
  cols?: 3 | 4 | 5;
}

const aspectClass: Record<NonNullable<PhotoStripProps["aspect"]>, string> = {
  "3/4": "aspect-[3/4]",
  "4/3": "aspect-[4/3]",
  "1/1": "aspect-square",
};

const colsClass: Record<NonNullable<PhotoStripProps["cols"]>, string> = {
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
};

/**
 * Horizontal photo strip — used as an editorial "from the field" interrupt
 * inside a Section. Becomes a 2-column grid on mobile.
 */
export function PhotoStrip({
  photos,
  className,
  aspect = "4/3",
  cols = 4,
}: PhotoStripProps) {
  return (
    <ul
      className={cn(
        "grid gap-3 sm:gap-4",
        "grid-cols-2 md:grid-cols-3",
        colsClass[cols],
        className,
      )}
    >
      {photos.map((p, i) => (
        <li key={`${p.src}-${i}`} className="group">
          <div
            className={cn(
              "relative w-full overflow-hidden border border-line bg-paper-warm",
              aspectClass[aspect],
            )}
          >
            <Image
              src={p.src}
              alt={p.alt}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
              unoptimized
            />
          </div>
          {p.caption && (
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
              {p.caption}
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}
