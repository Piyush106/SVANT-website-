import Link from "next/link";
import { BrandLockup } from "@/components/ui/Logomark";
import { MobileMenuToggle } from "./MobileMenuToggle";
import { primaryNav, primaryCta } from "@/data/nav";
import { site } from "@/lib/site";

/**
 * Top strip + sticky main nav. Mostly Server Component; the mobile toggle is
 * the only Client island.
 *
 * The top strip carries durable organizational context (Estd. 2010, registration,
 * states covered) plus a primary phone — never a Donate link (per user direction).
 */
export function SiteHeader() {
  return (
    <header className="relative z-50">
      {/* Top strip */}
      <div className="bg-ink text-paper-warm">
        <div className="mx-auto flex max-w-site flex-wrap items-center justify-between gap-y-1 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] md:px-8 md:text-[11px]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>Estd. 2010</span>
            <span aria-hidden="true" className="opacity-40">
              ·
            </span>
            <span className="hidden sm:inline">
              Regd. under Govt. of Jharkhand
            </span>
            <span aria-hidden="true" className="hidden opacity-40 sm:inline">
              ·
            </span>
            <span className="hidden md:inline">
              Operating across {site.statesCovered} states
            </span>
          </div>
          <div className="flex items-center gap-4 text-gold-soft">
            <a
              href={`tel:${site.contact.phones[0].replace(/\s/g, "")}`}
              className="transition-colors hover:text-paper"
            >
              {site.contact.phones[0]}
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav
        className="sticky top-0 z-40 border-b border-line backdrop-blur supports-[backdrop-filter]:bg-paper/90"
        style={{ backgroundColor: "rgba(250, 246, 238, 0.94)" }}
        aria-label="Primary"
      >
        <div className="mx-auto flex max-w-site items-center justify-between gap-6 px-4 py-3 md:px-8 md:py-4">
          <Link
            href="/"
            className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2"
            aria-label="SVANT India — home"
          >
            <BrandLockup />
          </Link>

          <ul className="hidden items-center gap-8 lg:flex">
            {primaryNav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group relative font-display text-[15px] text-ink"
                >
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 block h-px w-0 bg-terracotta transition-all duration-500 ease-editorial group-hover:w-full"
                  />
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={primaryCta.href}
                className="inline-flex items-center gap-2 bg-ink px-5 py-2.5 font-body text-[14px] text-paper transition-colors hover:bg-terracotta"
              >
                {primaryCta.label}
              </Link>
            </li>
          </ul>

          <MobileMenuToggle />
        </div>
      </nav>
    </header>
  );
}
