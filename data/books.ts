/**
 * Founder Rashmi Ranjan's published books — verified from his Amazon author page.
 * Source: Content Bible §6.4 + v2 dossier §2.1.
 *
 * Cover images: we deliberately render typographic "covers" rather than
 * fetching the Amazon JPEGs, so the founders page stays on-brand and
 * loads instantly. The Amazon links remain the canonical "read more" path.
 */

export interface Book {
  slug: string;
  title: string;
  subtitle?: string;
  year: number;
  asin: string;
  amazonUrl: string;
  blurb: string;
  /** Background colour for the typographic cover. */
  cover: "maroon" | "ink" | "sage";
  /** Reading-age range (where stated). */
  audience?: string;
}

export const books: Book[] = [
  {
    slug: "debacle-of-life",
    title: "Debacle of Life",
    subtitle: "A Journey of a Futurist",
    year: 2017,
    asin: "B06Y4BQLSW",
    amazonUrl: "https://www.amazon.in/dp/B06Y4BQLSW",
    blurb:
      "Change Management For All — Book 1. Explores the grey areas of human downfall and offers practical tools for renewal. Built on twenty-seven years of public speaking and thirteen years of corporate consulting.",
    cover: "maroon",
  },
  {
    slug: "crush-of-an-underdog",
    title: "Crush of an Underdog",
    subtitle: "A Fallacy Uncovered",
    year: 2017,
    asin: "B0725RFBQW",
    amazonUrl: "https://www.amazon.in/dp/B0725RFBQW",
    blurb:
      "A teenage love story under social pressure — examining parental, peer and teacher influence on adolescent emotional development.",
    cover: "ink",
    audience: "Reading age 12-18",
  },
];
