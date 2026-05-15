import Link from "next/link";
import { site } from "@/lib/site";

/**
 * Homepage — Phase 0 placeholder.
 *
 * This is a tokens-only render that proves:
 *  - Fraunces / Newsreader / JetBrains Mono load via next/font and resolve through
 *    the CSS variables --font-display, --font-body, --font-mono.
 *  - The paper-cream background + texture overlay + ink colour palette work.
 *  - Tailwind tokens (`bg-paper`, `text-ink`, `text-maroon`, `font-display`, etc.) compile.
 *
 * The full editorial homepage lands in Phase 2 — see `SVANT_assets/_reference/index.html`.
 */
export default function HomePage() {
  return (
    <main id="main" className="mx-auto max-w-site px-4 py-20 md:px-8 md:py-32">
      <p className="font-mono text-eyebrow uppercase text-maroon">
        Phase 0 · Scaffold verified
      </p>
      <h1 className="mt-8 font-display text-display-xl font-light text-ink accent-italic">
        Surya Veena <em>Adarsh</em>
        <br />
        Niketan Trust
      </h1>
      <p className="mt-10 max-w-2xl font-body text-lg leading-relaxed text-ink/80">
        A non-profit established {site.founded.split(" ")[1]}, running UDDAN —{" "}
        India&apos;s first customised programme on Change Management For All —
        across schools, colleges, PSUs, and government. The full site is under
        construction.
      </p>

      <div className="mt-16 border-t border-ink/20 pt-8 font-mono text-xs uppercase tracking-mono text-ink/60">
        <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-4">
          <span>{site.contact.phones[0]}</span>
          <span>{site.contact.emails[0]}</span>
          <span>Estd. {site.founded.split(" ")[1]}</span>
          <span>Operating across {site.statesCovered} states</span>
        </div>
      </div>

      <div className="mt-20 grid gap-6 sm:grid-cols-3">
        <DevLink href="/styleguide" label="Styleguide" />
        <DevLink href="/about" label="About (stub)" />
        <DevLink href="/uddan" label="UDDAN (stub)" />
      </div>
    </main>
  );
}

function DevLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="group flex items-center justify-between border-b border-ink/20 pb-3 font-mono text-xs uppercase tracking-mono text-ink transition-colors hover:text-terracotta"
    >
      <span>{label}</span>
      <span className="transition-transform group-hover:translate-x-1">→</span>
    </Link>
  );
}
