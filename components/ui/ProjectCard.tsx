import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

export type ProjectKind = "uddan" | "utthan" | "pehchan";

interface ProjectCardProps {
  num: string;
  kind: ProjectKind;
  mark: string;
  tagline: string;
  description: string;
  bullets: string[];
  href: string;
  cta?: string;
  /** Optional photo shown as the top section of the card. */
  imageSrc?: string;
  imageAlt?: string;
}

const accentClass: Record<
  ProjectKind,
  { border: string; mark: string; bg: string; chip: string }
> = {
  uddan: {
    border: "border-t-maroon",
    mark: "text-maroon",
    bg: "from-maroon/85 to-maroon-deep/90",
    chip: "bg-maroon text-paper",
  },
  utthan: {
    border: "border-t-dusk",
    mark: "text-dusk",
    bg: "from-dusk/85 to-maroon-deep/90",
    chip: "bg-dusk text-paper",
  },
  pehchan: {
    border: "border-t-sage",
    mark: "text-sage",
    bg: "from-sage/80 to-ink/85",
    chip: "bg-sage text-paper",
  },
};

/**
 * UDDAN / UTTHAN / PEHCHAN project card.
 * If `imageSrc` is provided, the card opens with a 16:9 photo + a tinted brand
 * overlay carrying the mark. Otherwise renders the typographic-only variant
 * (used as a fallback if photos aren't yet available).
 */
export function ProjectCard({
  num,
  kind,
  mark,
  tagline,
  description,
  bullets,
  href,
  cta = "Enter",
  imageSrc,
  imageAlt,
}: ProjectCardProps) {
  const a = accentClass[kind];

  return (
    <Link
      href={href}
      className={cn(
        "group flex h-full flex-col overflow-hidden border-t-4 bg-paper transition-all duration-500 ease-editorial hover:-translate-y-1.5 hover:shadow-[0_24px_44px_-24px_rgba(26,24,20,0.28)]",
        a.border,
      )}
    >
      {imageSrc && (
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <Image
            src={imageSrc}
            alt={imageAlt ?? `${mark} programme`}
            fill
            sizes="(min-width: 1024px) 480px, 100vw"
            className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
            unoptimized
          />
          <div
            aria-hidden="true"
            className={cn(
              "absolute inset-0 bg-gradient-to-br opacity-90 mix-blend-multiply",
              a.bg,
            )}
          />
          <div className="absolute left-6 top-5">
            <span
              className={cn(
                "inline-flex items-center px-2 py-1 font-mono text-[10px] uppercase tracking-[0.18em]",
                a.chip,
              )}
            >
              {num}
            </span>
          </div>
          <div className="absolute bottom-5 left-6 right-6">
            <p className="font-display text-[56px] font-light leading-[0.95] tracking-[-0.04em] text-paper md:text-[64px]">
              {mark}
            </p>
            <p className="mt-1 font-display text-[17px] italic text-paper-warm">
              &ldquo;{tagline}&rdquo;
            </p>
          </div>
        </div>
      )}

      <div className="flex flex-1 flex-col p-8 pt-7">
        {!imageSrc && (
          <>
            <div className="font-display text-[14px] text-mute">{num}</div>
            <div
              className={cn(
                "mt-2 font-display text-[64px] font-light leading-none tracking-[-0.04em]",
                a.mark,
              )}
            >
              {mark}
            </div>
            <p className="mt-2 font-display text-[18px] italic text-ink-soft">
              &ldquo;{tagline}&rdquo;
            </p>
          </>
        )}
        <p className={cn("font-body text-[15px] leading-relaxed text-ink-soft", imageSrc ? "" : "mt-6")}>
          {description}
        </p>
        <ul className="mt-5 flex-1 list-none space-y-2 border-t border-line pt-4">
          {bullets.map((b) => (
            <li
              key={b}
              className="flex items-start gap-3 font-body text-[13px] text-ink-soft"
            >
              <span className="shrink-0 text-terracotta">—</span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
        <span className="mt-6 inline-flex items-center gap-2 border-b border-ink pb-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink self-start">
          {cta}
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </span>
      </div>
    </Link>
  );
}
