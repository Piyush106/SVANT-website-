import { cn } from "@/lib/cn";

type Accent = "maroon" | "terracotta" | "sage" | "dusk" | "gold-soft";

interface MetaRow {
  label: string;
  value: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  accent?: Accent;
  meta?: MetaRow[];
  /** Use light variant when the previous section is dark (rare). */
  light?: boolean;
}

const accentTextClass: Record<Accent, string> = {
  maroon: "text-maroon [&_em]:text-maroon",
  terracotta: "text-maroon [&_em]:text-terracotta",
  sage: "text-maroon [&_em]:text-sage",
  dusk: "text-maroon [&_em]:text-dusk",
  "gold-soft": "text-maroon [&_em]:text-gold-soft",
};

const accentRuleClass: Record<Accent, string> = {
  maroon: "before:bg-maroon",
  terracotta: "before:bg-terracotta",
  sage: "before:bg-sage",
  dusk: "before:bg-dusk",
  "gold-soft": "before:bg-gold-soft",
};

/**
 * Editorial page header used on every non-home top-level route.
 * Pattern:
 *   ─── eyebrow
 *   Display title with optional <em> accent
 *   Two-column body: lead paragraph left, optional meta rows right.
 */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  accent = "maroon",
  meta,
}: PageHeroProps) {
  return (
    <header className="border-b border-line bg-paper">
      <div className="mx-auto max-w-site px-4 pb-16 pt-16 md:px-8 md:pb-20 md:pt-20">
        <p
          className={cn(
            "inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-eyebrow",
            "before:inline-block before:h-px before:w-8",
            accentTextClass[accent].split(" ")[0],
            accentRuleClass[accent],
          )}
        >
          <span aria-hidden="true" />
          <span>{eyebrow}</span>
        </p>

        <h1
          className={cn(
            "mt-7 max-w-4xl font-display text-display-lg font-light leading-[1.05] tracking-tight text-ink",
            "[&_em]:font-normal [&_em]:italic",
            accentTextClass[accent].split(" ").slice(1).join(" "),
          )}
        >
          {title}
        </h1>

        {(subtitle || meta) && (
          <div className="mt-10 grid gap-8 border-t border-ink pt-6 md:grid-cols-[1fr_auto] md:gap-16">
            {subtitle ? (
              <p className="max-w-2xl font-body text-lg leading-relaxed text-ink-soft">
                {subtitle}
              </p>
            ) : (
              <span />
            )}
            {meta && meta.length > 0 && (
              <dl className="md:min-w-[280px]">
                {meta.map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft"
                  >
                    <dt>{row.label}</dt>
                    <dd className="text-mute">{row.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
