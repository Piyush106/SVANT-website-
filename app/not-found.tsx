import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found · SVANT India",
};

export default function NotFound() {
  return (
    <main id="main" className="mx-auto max-w-site px-4 py-32 md:px-8 md:py-48">
      <p className="font-mono text-eyebrow uppercase text-maroon">404 · Page not found</p>
      <h1 className="mt-6 max-w-2xl font-display text-display-md font-light text-ink accent-italic">
        The page you sought may have moved, retired, or never existed.
      </h1>
      <p className="mt-8 max-w-xl font-body text-lg leading-relaxed text-ink/75">
        SVANT India is a large site spanning fifteen years of work — try one of
        the entry points below, or return home.
      </p>
      <div className="mt-12 grid gap-3 sm:grid-cols-2 md:max-w-xl">
        {[
          { href: "/", label: "Homepage" },
          { href: "/about", label: "About the Trust" },
          { href: "/uddan", label: "UDDAN — Change Management" },
          { href: "/contact", label: "Contact" },
        ].map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="group flex items-center justify-between border-b border-ink/20 pb-3 font-mono text-xs uppercase tracking-mono text-ink transition-colors hover:text-terracotta"
          >
            <span>{l.label}</span>
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
