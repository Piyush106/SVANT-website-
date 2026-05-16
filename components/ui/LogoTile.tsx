import Image from "next/image";
import Link from "next/link";
import type { Partner } from "@/lib/types";
import { Badge } from "./Badge";
import { cn } from "@/lib/cn";

interface LogoTileProps {
  partner: Partner;
  className?: string;
}

/**
 * Single logo tile. Per user direction:
 *  - Renders only when `partner.logoSrc` is present.
 *  - Returns `null` otherwise (no Fraunces wordmark fallback).
 *
 * Partners without a logo are surfaced via the prose "Also engaged with…"
 * list rendered elsewhere on each clients section, not here.
 */
export function LogoTile({ partner, className }: LogoTileProps) {
  if (!partner.logoSrc) return null;

  const inner = (
    <>
      <div className="flex h-16 w-full items-center justify-center">
        <Image
          src={partner.logoSrc}
          alt={partner.name}
          width={200}
          height={80}
          className="max-h-16 w-auto object-contain"
          unoptimized
        />
      </div>
      <p className="mt-3 line-clamp-2 text-center font-mono text-[10px] uppercase leading-tight tracking-[0.14em] text-mute">
        {partner.shortName ?? partner.name}
      </p>
      {partner.badge && (
        <div className="mt-2 flex justify-center">
          <Badge
            variant={
              partner.badge === "Navratna"
                ? "maroon"
                : partner.featured
                  ? "gold"
                  : "outline"
            }
          >
            {partner.badge}
          </Badge>
        </div>
      )}
    </>
  );

  const baseClasses = cn(
    "group flex h-full flex-col justify-center border border-line bg-paper p-6 transition-all duration-300 ease-editorial hover:-translate-y-0.5 hover:border-maroon/30 hover:shadow-[0_12px_24px_-16px_rgba(26,24,20,0.18)]",
    partner.featured && "border-maroon/50 bg-paper-warm",
    className,
  );

  if (partner.href) {
    return (
      <Link
        href={partner.href}
        target={partner.href.startsWith("http") ? "_blank" : undefined}
        rel={partner.href.startsWith("http") ? "noopener noreferrer" : undefined}
        className={baseClasses}
        aria-label={partner.name}
      >
        {inner}
      </Link>
    );
  }
  return (
    <div className={baseClasses} role="img" aria-label={partner.name}>
      {inner}
    </div>
  );
}

interface LogoGridProps {
  partners: Partner[];
  className?: string;
}

/**
 * Grid wrapper. Filters out partners without logos automatically — the
 * remainder appear in the sibling prose list (see `ProsePartnerList`).
 */
export function LogoGrid({ partners, className }: LogoGridProps) {
  const withLogos = partners.filter((p) => p.logoSrc);
  if (withLogos.length === 0) return null;
  return (
    <ul
      className={cn(
        "grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5",
        className,
      )}
    >
      {withLogos.map((p) => (
        <li key={p.name}>
          <LogoTile partner={p} />
        </li>
      ))}
    </ul>
  );
}

interface ProsePartnerListProps {
  partners: Partner[];
  /** Heading text — defaults to "Also engaged with". */
  heading?: string;
  className?: string;
}

/**
 * Prose fallback for partners we do not have logos for. Mockup-consistent
 * editorial-text format with a leading section eyebrow.
 */
export function ProsePartnerList({
  partners,
  heading = "Also engaged with",
  className,
}: ProsePartnerListProps) {
  const withoutLogos = partners.filter((p) => !p.logoSrc);
  if (withoutLogos.length === 0) return null;
  return (
    <div className={cn("border-t border-line pt-6", className)}>
      <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-mute">
        {heading}
      </p>
      <p className="max-w-3xl font-body text-[15px] leading-relaxed text-ink/80">
        {withoutLogos.map((p, i) => (
          <span key={p.name}>
            <span className="text-ink">{p.shortName ?? p.name}</span>
            {i < withoutLogos.length - 1 && (
              <span aria-hidden="true" className="mx-2 text-mute">
                ·
              </span>
            )}
          </span>
        ))}
      </p>
    </div>
  );
}
