import type { FounderProfile } from "@/lib/types";
import { site } from "@/lib/site";

/**
 * Founder profiles. Portraits intentionally left undefined — the FounderProfile
 * component renders typographic initials (RR / SR) as a tasteful fallback per
 * the mockup. Drop photos under `public/founders/` and add `portraitSrc` here
 * to replace the initials.
 *
 * Bio HTML uses `<em>` for the Fraunces italic accent.
 */
export const founders: FounderProfile[] = [
  {
    slug: "rashmi-ranjan",
    name: "Rashmi Ranjan",
    role: "Trustee · Founder · CEO",
    initials: "RR",
    headline: "A trainer the system pays attention to.",
    bio: "Twenty-seven years of public speaking. Thirteen years consulting top corporate and government departments across India and the US. Founder of UDDAN, CEO of Sri Radha Baba Gaw Sewa Sansthan. NIF-certified consultant of the Department of Science &amp; Technology, GOI. Recipient of the <em>Asian Education Award</em> and the <em>Rotary Youth Leadership Award</em>. Two books on Amazon.",
    creds: [
      {
        label: "Certifications",
        value:
          "Lean Six Sigma · PG Project Management · VSkills · World Bank Public Procurement",
      },
      {
        label: "Awards",
        value:
          "Asian Education Award · Rotary RYLA · Delhi Govt. Business Blasters (2 consec. yrs)",
      },
      {
        label: "Books",
        value:
          '"Debacle of Life" (2017) · "Crush of an Underdog" (2017)',
      },
      {
        label: "Forums",
        value: "NIF-DST GOI · NASSCOM Emerge Forum",
      },
      {
        label: "Alumnus",
        value: "IIIT Kolkata · First Batch · 2000",
      },
    ],
    links: [
      { label: "LinkedIn", href: site.social.linkedinRashmi },
      { label: "Author page", href: site.social.amazonAuthor },
    ],
  },
  {
    slug: "shalini-ranjan",
    name: "Shalini Ranjan",
    role: "Head · HR & CSR",
    initials: "SR",
    headline: "The architect of partnerships and people.",
    bio: "Co-founder and Head of HR &amp; CSR. Sixteen-plus years across IT/ITES, education, telecom, healthcare and logistics. Lean Six Sigma certified. Anchors corporate CSR lead-generation and the connections between SVANT and HR heads across India's PSU and private sector.",
    creds: [
      {
        label: "Education",
        value: "B.E. · Rajiv Gandhi College of Engineering, Chandrapur",
      },
      {
        label: "Certifications",
        value: "VSkills Certified HR Manager · Lean Six Sigma Yellow Belt",
      },
      {
        label: "Domains",
        value:
          "CSR project sourcing · Corporate HR liaison · Cancer & women safety campaigns under UTTHAN",
      },
      {
        label: "Based in",
        value: "Gorakhpur, Uttar Pradesh",
      },
    ],
    links: [{ label: "LinkedIn", href: site.social.linkedinShalini }],
  },
];

export function founderBySlug(slug: string) {
  return founders.find((f) => f.slug === slug);
}
