"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { primaryNav, primaryCta } from "@/data/nav";
import { cn } from "@/lib/cn";

/**
 * Mobile-only slide-down menu. Toggle button visible <960px (matches mockup
 * breakpoint). Closes on route change or escape key.
 */
export function MobileMenuToggle() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", handler);
    // Lock body scroll while open.
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu-panel"
        onClick={() => setOpen((v) => !v)}
        className="-mr-2 inline-flex size-10 items-center justify-center p-2 lg:hidden"
      >
        <span className="relative block h-4 w-6">
          <span
            className={cn(
              "absolute left-0 top-0 block h-px w-6 bg-ink transition-transform duration-300",
              open && "translate-y-[7px] rotate-45",
            )}
          />
          <span
            className={cn(
              "absolute left-0 top-[7px] block h-px w-6 bg-ink transition-opacity duration-200",
              open && "opacity-0",
            )}
          />
          <span
            className={cn(
              "absolute left-0 top-[14px] block h-px w-6 bg-ink transition-transform duration-300",
              open && "-translate-y-[7px] -rotate-45",
            )}
          />
        </span>
      </button>

      {open && (
        <div
          id="mobile-menu-panel"
          className="fixed inset-x-0 top-[var(--mobile-menu-top,118px)] z-40 origin-top animate-reveal-up bg-paper shadow-[0_20px_40px_-20px_rgba(26,24,20,0.25)] lg:hidden"
        >
          <nav className="mx-auto flex max-w-site flex-col gap-1 px-4 py-6 md:px-8">
            {primaryNav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="border-b border-line py-4 font-display text-lg text-ink transition-colors hover:text-terracotta"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={primaryCta.href}
              className="mt-4 inline-flex items-center justify-between bg-ink px-5 py-4 font-body text-base text-paper transition-colors hover:bg-terracotta"
            >
              <span>{primaryCta.label}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
