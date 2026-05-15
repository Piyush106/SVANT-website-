/**
 * Navigation source-of-truth — used by SiteHeader and SiteFooter.
 * Update here once; both surfaces stay in sync.
 *
 * No "/donate" anywhere: per user direction, every monetary path routes
 * through /contact.
 */

export interface NavLink {
  label: string;
  href: string;
  /** External links open in a new tab; defaults to false for in-site routes. */
  external?: boolean;
}

export const primaryNav: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/uddan" },
  { label: "Impact", href: "/impact" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Insights", href: "/insights" },
];

export const primaryCta: NavLink = {
  label: "Book a Workshop",
  href: "/contact",
};

/* ── Footer ──────────────────────────────────────────────────────────────── */

export interface NavGroup {
  heading: string;
  links: NavLink[];
}

export const footerGroups: NavGroup[] = [
  {
    heading: "Projects",
    links: [
      { label: "UDDAN — Change Management", href: "/uddan" },
      { label: "UTTHAN — Women & Health", href: "/utthan" },
      { label: "PEHCHAN — Environment", href: "/pehchan" },
      { label: "UPCAT — Career Test", href: "/uddan/upcat" },
      { label: "LADO — Rural Women", href: "/utthan/lado" },
    ],
  },
  {
    heading: "The Trust",
    links: [
      { label: "About SVANT", href: "/about" },
      { label: "Founders", href: "/founders" },
      { label: "Impact & Numbers", href: "/impact" },
      { label: "Press & Awards", href: "/press" },
      { label: "Careers & Internships", href: "/careers" },
    ],
  },
  {
    heading: "Engage",
    links: [
      { label: "Book a Workshop", href: "/contact" },
      { label: "CSR Partnership", href: "/get-involved/csr" },
      { label: "Volunteer", href: "/get-involved/volunteer" },
      { label: "Get Involved", href: "/get-involved" },
      { label: "Clients & Partners", href: "/clients" },
    ],
  },
];

export const legalLinks: NavLink[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Transparency", href: "/transparency" },
];
