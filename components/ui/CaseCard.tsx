import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/lib/types";
import { cn } from "@/lib/cn";

interface CaseCardProps {
  study: CaseStudy;
  /** Dark/inverted treatment for the maroon-deep homepage band. */
  inverted?: boolean;
  /** Optional thumbnail image. When present, card opens with a 16:9 photo. */
  imageSrc?: string;
  imageAlt?: string;
}

/**
 * Case-study preview card. Used on the homepage `cases` band (dark/inverted)
 * and on the `/case-studies` listing page (light variant).
 *
 * If `imageSrc` is provided, renders as image-on-top + content-below.
 */
export function CaseCard({
  study,
  inverted = false,
  imageSrc,
  imageAlt,
}: CaseCardProps) {
  const href = `/case-studies/${study.slug}`;

  if (inverted) {
    return (
      <Link
        href={href}
        className="group flex h-full flex-col overflow-hidden border border-paper/15 bg-paper/5 transition-all duration-500 ease-editorial hover:border-gold-soft hover:bg-paper/10"
      >
        {imageSrc && (
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <Image
              src={imageSrc}
              alt={imageAlt ?? study.title}
              fill
              sizes="(min-width: 1024px) 420px, 100vw"
              className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
              unoptimized
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-maroon-deep/85 via-maroon-deep/30 to-transparent"
            />
            <div className="absolute left-5 top-5 inline-flex items-center px-2 py-1 bg-maroon text-paper font-mono text-[10px] uppercase tracking-[0.18em]">
              {study.category}
            </div>
            <div className="absolute bottom-4 right-5 text-right">
              <p className="font-display text-[26px] leading-none text-gold-soft">
                {study.statValue}
              </p>
              <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-paper-warm/80">
                {study.statLabel}
              </p>
            </div>
          </div>
        )}
        <div className="flex flex-1 flex-col p-7">
          {!imageSrc && (
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-gold-soft">
              {study.category}
            </p>
          )}
          <h3
            className={cn(
              "font-display text-[24px] font-normal leading-[1.2] text-paper",
              imageSrc ? "" : "mt-5",
            )}
          >
            {study.title}
          </h3>
          <p className="mt-3 flex-1 font-body text-[14px] leading-relaxed text-paper-warm/80">
            {study.meta}
          </p>
          {!imageSrc && (
            <>
              <p className="mt-6 font-display text-[22px] text-gold-soft">
                {study.statValue}
              </p>
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-paper-warm/60">
                {study.statLabel}
              </p>
            </>
          )}
          <span className="mt-5 inline-flex items-center gap-2 self-start border-b border-gold-soft pb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-paper">
            Read the case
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

  // Light variant
  return (
    <Link
      href={href}
      className="group flex h-full flex-col overflow-hidden border border-line bg-paper transition-all duration-500 ease-editorial hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(26,24,20,0.18)]"
    >
      {imageSrc && (
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <Image
            src={imageSrc}
            alt={imageAlt ?? study.title}
            fill
            sizes="(min-width: 1024px) 420px, 100vw"
            className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
            unoptimized
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent"
          />
          <div className="absolute left-5 top-5 inline-flex items-center px-2 py-1 bg-paper text-maroon font-mono text-[10px] uppercase tracking-[0.18em]">
            {study.category}
          </div>
          <div className="absolute bottom-4 right-5 text-right">
            <p className="font-display text-[26px] leading-none text-paper">
              {study.statValue}
            </p>
            <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-paper-warm">
              {study.statLabel}
            </p>
          </div>
        </div>
      )}
      <div className="flex flex-1 flex-col p-7">
        {!imageSrc && (
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-terracotta">
            {study.category}
          </p>
        )}
        <h3
          className={cn(
            "font-display text-[24px] font-normal leading-[1.2] text-ink",
            imageSrc ? "" : "mt-5",
          )}
        >
          {study.title}
        </h3>
        <p className="mt-3 flex-1 font-body text-[14px] leading-relaxed text-ink-soft">
          {study.meta}
        </p>
        {!imageSrc && (
          <>
            <p className="mt-6 font-display text-[22px] text-maroon">
              {study.statValue}
            </p>
            <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
              {study.statLabel}
            </p>
          </>
        )}
        <span className="mt-5 inline-flex items-center gap-2 self-start border-b border-ink pb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ink">
          Read the case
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
