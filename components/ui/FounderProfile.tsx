import Image from "next/image";
import Link from "next/link";
import type { FounderProfile as FounderProfileModel } from "@/lib/types";

interface FounderProfileProps {
  founder: FounderProfileModel;
}

/**
 * Founder display block — used on the homepage and on `/founders`.
 *
 * Portrait handling:
 *  - If `portraitSrc` is provided, render the photo.
 *  - Otherwise fall back to typographic initials in Fraunces — mockup pattern.
 */
export function FounderProfile({ founder }: FounderProfileProps) {
  return (
    <article className="relative">
      <div className="relative mb-7 aspect-[4/5] w-full overflow-hidden border border-line bg-paper-warm">
        {founder.portraitSrc ? (
          <Image
            src={founder.portraitSrc}
            alt={`${founder.name} — ${founder.role}`}
            fill
            sizes="(min-width: 1024px) 600px, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span
              className="font-display text-[180px] font-extralight leading-none tracking-[-0.08em] text-line"
              aria-hidden="true"
            >
              {founder.initials}
            </span>
          </div>
        )}
        <div className="absolute bottom-5 left-5 font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
          {founder.role}
        </div>
      </div>

      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-terracotta">
        {founder.name}
      </p>
      <h3 className="mt-2 font-display text-[44px] font-normal leading-[1.1] tracking-[-0.02em] text-ink">
        {founder.headline}
      </h3>
      <p className="mt-5 font-body text-[16px] leading-relaxed text-ink-soft [&_em]:font-normal [&_em]:italic [&_em]:text-maroon">
        <span dangerouslySetInnerHTML={{ __html: founder.bio }} />
      </p>

      <dl className="mt-6 grid gap-3 border-t border-line pt-5">
        {founder.creds.map((cred) => (
          <div
            key={cred.label}
            className="flex items-baseline gap-4 font-body text-[13px]"
          >
            <dt className="min-w-[88px] shrink-0 font-mono text-[10px] uppercase tracking-[0.15em] text-mute">
              {cred.label}
            </dt>
            <dd className="text-ink">{cred.value}</dd>
          </div>
        ))}
      </dl>

      {founder.links.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          {founder.links.map((l) => {
            const external = /^https?:/i.test(l.href);
            const className =
              "inline-flex items-center gap-2 border-b border-ink pb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink hover:text-terracotta hover:border-terracotta transition-colors";
            return external ? (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
              >
                {l.label} →
              </a>
            ) : (
              <Link key={l.href} href={l.href} className={className}>
                {l.label} →
              </Link>
            );
          })}
        </div>
      )}
    </article>
  );
}
