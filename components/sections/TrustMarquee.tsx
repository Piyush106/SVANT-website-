import { marqueeNames } from "@/data/marquee";

interface TrustMarqueeProps {
  label?: string;
}

/**
 * Infinite-scroll partner names on the ink dark band. The track is duplicated
 * so the keyframe `transform: translateX(-50%)` produces a seamless loop.
 *
 * Reduced-motion users see a static wrapped grid instead (the marquee class
 * inherits `prefers-reduced-motion` rules from globals.css).
 */
export function TrustMarquee({
  label = "Trusted by · Worked with · Recognised by",
}: TrustMarqueeProps) {
  const ticker = (
    <span className="inline-flex items-center gap-16 whitespace-nowrap font-display text-[20px] text-paper-warm">
      {marqueeNames.map((name) => (
        <span key={name} className="inline-flex items-center gap-16">
          <span>{name}</span>
          <span
            aria-hidden="true"
            className="inline-block size-1.5 rounded-full bg-terracotta"
          />
        </span>
      ))}
    </span>
  );

  return (
    <section
      aria-label="Partner organisations"
      className="relative overflow-hidden border-y border-maroon-deep bg-ink py-7"
    >
      <p className="mb-4 text-center font-mono text-[11px] uppercase tracking-[0.3em] text-gold-soft">
        {label}
      </p>

      {/* Animated track (hidden when user prefers reduced motion via globals.css) */}
      <div
        className="flex animate-marquee gap-16 motion-reduce:animate-none"
        aria-hidden="true"
      >
        {ticker}
        {ticker}
      </div>

      {/* Static fallback for reduced-motion users */}
      <ul className="sr-only motion-reduce:not-sr-only motion-reduce:mx-auto motion-reduce:flex motion-reduce:max-w-site motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-6 motion-reduce:gap-y-1 motion-reduce:px-4 motion-reduce:font-display motion-reduce:text-paper-warm">
        {marqueeNames.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    </section>
  );
}
