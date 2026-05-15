import Link from "next/link";
import { BrandLockup } from "@/components/ui/Logomark";
import { footerGroups, legalLinks } from "@/data/nav";
import { site } from "@/lib/site";
import { cn } from "@/lib/cn";

interface FooterColumnProps {
  heading: string;
  children: React.ReactNode;
}

function FooterColumn({ heading, children }: FooterColumnProps) {
  return (
    <div>
      <h4 className="mb-5 font-mono text-[11px] font-normal uppercase tracking-[0.22em] text-gold-soft">
        {heading}
      </h4>
      <ul className="space-y-3">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  external,
  children,
}: {
  href: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  const className =
    "text-[14px] text-paper-warm transition-colors hover:text-terracotta";
  if (external || /^(https?:|mailto:|tel:)/i.test(href)) {
    const target =
      external && !href.startsWith("mailto:") && !href.startsWith("tel:")
        ? { target: "_blank", rel: "noopener noreferrer" as const }
        : {};
    return (
      <a href={href} className={className} {...target}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

const socials = [
  { label: "FB", href: site.social.facebookPage },
  { label: "LI", href: site.social.linkedinOrg },
  { label: "YT", href: site.social.youtube },
  { label: "BLOG", href: site.social.legacyBlog },
];

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper-warm">
      <div className="mx-auto max-w-site px-4 pb-8 pt-20 md:px-8 md:pt-24">
        <div
          className={cn(
            "grid gap-10 border-b border-paper/15 pb-14",
            "grid-cols-1 sm:grid-cols-2 lg:grid-cols-5",
          )}
        >
          <div className="sm:col-span-2 lg:col-span-1">
            <BrandLockup inverted />
            <p className="mt-5 max-w-sm font-body text-[14px] leading-relaxed text-paper-warm/60">
              A non-profit registered under the Government of Jharkhand. Working
              across schools, colleges, corporates, government, and rural
              communities to rewire People, Process and System.
            </p>
          </div>

          {footerGroups.map((group) => (
            <FooterColumn key={group.heading} heading={group.heading}>
              {group.links.map((link) => (
                <li key={link.href}>
                  <FooterLink href={link.href} external={link.external}>
                    {link.label}
                  </FooterLink>
                </li>
              ))}
            </FooterColumn>
          ))}

          <FooterColumn heading="Reach Us">
            {site.contact.phones.map((phone) => (
              <li key={phone}>
                <FooterLink href={`tel:${phone.replace(/\s/g, "")}`}>
                  {phone}
                </FooterLink>
              </li>
            ))}
            {site.contact.emails.map((email) => (
              <li key={email}>
                <FooterLink href={`mailto:${email}`}>{email}</FooterLink>
              </li>
            ))}
          </FooterColumn>
        </div>

        <div className="mt-8 flex flex-col-reverse items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="font-mono text-[11px] uppercase tracking-[0.15em] text-paper-warm/50">
            © 2010 — 2026 · Surya Veena Adarsh Niketan Trust · All rights reserved
          </div>
          <nav
            aria-label="Legal"
            className="flex flex-wrap items-center gap-x-5 font-mono text-[11px] uppercase tracking-[0.15em] text-paper-warm/60"
          >
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-paper"
              >
                {link.label}
              </Link>
            ))}
            <span className="mx-2 opacity-40">·</span>
            <span className="flex items-center gap-4">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-paper"
                  aria-label={`SVANT on ${s.label}`}
                >
                  {s.label}
                </a>
              ))}
            </span>
          </nav>
        </div>
      </div>
    </footer>
  );
}
