import type { DataSource } from "./site";

/**
 * Partner / client institution.
 * Used by `data/partners.ts`, the `<LogoTile>` component, and the `/clients` page.
 *
 * Rules:
 * - If `logoSrc` is present, render the logo.
 * - If `logoSrc` is absent, do NOT render a wordmark tile (user override of original prompt).
 *   Instead, the partner appears in the prose "Also engaged with..." list per category.
 */
export type PartnerCategory =
  | "psu-govt"
  | "school"
  | "college"
  | "corporate"
  | "civic";

export interface Partner {
  /** Full institutional name as it should appear in copy. */
  name: string;
  /** Short label for chips / wordmarks. */
  shortName?: string;
  /** Path under /public/logos/ (e.g., "schools/DPS-Bokaro-Logo.jpg"). Undefined = no logo. */
  logoSrc?: string;
  category: PartnerCategory;
  /** Short badge shown beside the logo: "Multi-year", "Navratna", "AIR 158", "2025", etc. */
  badge?: string;
  /** Marks this as a featured / case-study partner. */
  featured?: boolean;
  /** Optional external link (e.g., to institution's own site or a case study). */
  href?: string;
  /** Where this engagement is documented. */
  source?: DataSource;
  /** One-line description of the engagement, used as a tooltip / sub-line. */
  engagement?: string;
}

export interface ImpactStat {
  /** Number text as displayed (e.g., "22,000+", "90+", "15"). */
  value: string;
  /** Optional small suffix or unit. */
  unit?: string;
  /** All-caps label. */
  label: string;
  /** Supporting note clarifying scope / date. */
  note: string;
  /** Where this number was sourced. */
  source: DataSource;
}

export interface TimelineEntry {
  /** Display string like "2010 · August" or "2017 — 2024". */
  date: string;
  title: string;
  description: string;
  /** Marks this as a current / active milestone (terracotta dot in the timeline). */
  active?: boolean;
}

export interface AwardEntry {
  name: string;
  issuer: string;
  /** Optional year string ("2018", "2 consecutive years"). */
  year?: string;
  /** Short top label: "Founder · Recognition", "Government of India", etc. */
  category: string;
}

export interface CaseStudy {
  slug: string;
  category: string;
  title: string;
  meta: string;
  statValue: string;
  statLabel: string;
  /** Marks featured case studies that appear on the homepage. */
  featured?: boolean;
}

export interface FounderProfile {
  slug: string;
  name: string;
  role: string;
  headline: string;
  bio: string;
  /** Path under /public/founders/ — undefined = render typographic initials. */
  portraitSrc?: string;
  initials: string;
  creds: { label: string; value: string }[];
  links: { label: string; href: string }[];
}

export interface Insight {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  /** "UDDAN" | "UTTHAN" | "PEHCHAN" | "Founder" — defaults to UDDAN. */
  bucket?: "UDDAN" | "UTTHAN" | "PEHCHAN" | "Founder";
  featured?: boolean;
  author?: string;
}
