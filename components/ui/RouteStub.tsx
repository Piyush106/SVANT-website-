import Link from "next/link";

interface RouteStubProps {
  eyebrow: string;
  title: string;
  phase: 1 | 2 | 3 | 4 | 5;
  description?: string;
}

/**
 * Phase 0 placeholder for a stubbed route — visually consistent across every
 * page so the nav skeleton looks intentional rather than half-built.
 * Replaced page-by-page as Phases 1-5 land.
 */
export function RouteStub({
  eyebrow,
  title,
  phase,
  description,
}: RouteStubProps) {
  return (
    <main id="main" className="mx-auto max-w-site px-4 py-24 md:px-8 md:py-40">
      <p className="font-mono text-eyebrow uppercase text-maroon">{eyebrow}</p>
      <h1 className="mt-6 max-w-3xl font-display text-display-md font-light text-ink accent-italic">
        {title}
      </h1>
      {description && (
        <p className="mt-8 max-w-2xl font-body text-lg leading-relaxed text-ink/75">
          {description}
        </p>
      )}
      <div className="mt-16 inline-flex items-center gap-3 border border-ink/20 bg-paper-warm px-4 py-2 font-mono text-xs uppercase tracking-mono text-mute">
        <span className="size-1.5 rounded-full bg-terracotta" />
        Lands in Phase {phase} — see CLAUDE_CODE_PROMPT.md §8
      </div>
      <div className="mt-12">
        <Link
          href="/"
          className="font-mono text-xs uppercase tracking-mono text-ink underline-offset-4 hover:underline"
        >
          ← Back to homepage
        </Link>
      </div>
    </main>
  );
}
