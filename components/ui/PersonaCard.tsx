import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

export type PersonaKind = "school" | "college" | "corporate" | "parent";

interface PersonaCardProps {
  num: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
  kind: PersonaKind;
  /** Optional photo backdrop. */
  imageSrc?: string;
  imageAlt?: string;
}

const icons: Record<PersonaKind, React.ReactElement> = {
  school: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4 12 L16 6 L28 12 L16 18 Z" />
      <path d="M8 14 L8 22 C8 24 11 26 16 26 C21 26 24 24 24 22 L24 14" />
      <line x1="28" y1="12" x2="28" y2="20" />
    </svg>
  ),
  college: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="6" y="10" width="20" height="16" />
      <path d="M10 10 V6 H22 V10" />
      <line x1="6" y1="18" x2="26" y2="18" />
      <circle cx="16" cy="22" r="1.5" fill="currentColor" />
    </svg>
  ),
  corporate: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="4" y="8" width="24" height="20" />
      <line x1="4" y1="14" x2="28" y2="14" />
      <line x1="10" y1="8" x2="10" y2="4" />
      <line x1="22" y1="8" x2="22" y2="4" />
      <rect x="14" y="20" width="4" height="8" />
    </svg>
  ),
  parent: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="11" cy="11" r="4" />
      <circle cx="21" cy="11" r="3" />
      <path d="M4 26 C4 22 7 19 11 19 C15 19 18 22 18 26" />
      <path d="M16 26 C16 23 18 21 21 21 C24 21 26 23 26 26" />
    </svg>
  ),
};

/**
 * "Who are you?" persona card. With image: photo banner + content below.
 * Without image: text-only card with icon.
 */
export function PersonaCard({
  num,
  title,
  description,
  href,
  ctaLabel,
  kind,
  imageSrc,
  imageAlt,
}: PersonaCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex h-full flex-col overflow-hidden bg-paper transition-colors duration-500 ease-editorial",
        "border-r border-line last:border-r-0 hover:bg-paper-warm",
      )}
    >
      {imageSrc && (
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <Image
            src={imageSrc}
            alt={imageAlt ?? title}
            fill
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
            unoptimized
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent"
          />
          <div className="absolute left-5 top-4 font-mono text-[10px] uppercase tracking-[0.2em] text-paper">
            {num}
          </div>
          <div className="absolute bottom-4 left-5 size-9 text-paper">
            {icons[kind]}
          </div>
        </div>
      )}
      <div className="flex flex-1 flex-col px-7 py-6">
        {!imageSrc && (
          <>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
              {num}
            </div>
            <div className="mt-5 text-maroon">
              <span className="block size-9">{icons[kind]}</span>
            </div>
          </>
        )}
        <h3
          className={cn(
            "font-display text-[22px] leading-tight text-ink",
            imageSrc ? "mt-0" : "mt-4",
          )}
        >
          {title}
        </h3>
        <p className="mt-3 flex-1 font-body text-[14px] leading-relaxed text-ink-soft">
          {description}
        </p>
        <span className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-terracotta self-start">
          {ctaLabel}
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1.5"
          >
            →
          </span>
        </span>
      </div>
    </Link>
  );
}
