import type { ImpactStat } from "@/lib/types";

/**
 * Verified impact metrics. Every entry's `source` matches a DataSource value
 * in `lib/site.ts` — that value is then attached to the rendered HTML as a
 * `data-source` attribute by the `<ImpactStat>` component.
 *
 * Numbers reconciled across:
 *  - Content Bible §6.8 (website-2024)
 *  - 2017 blog ("8,500+ participants in 10 months")
 *  - 2017 Amazon book bio ("15,000+ trained, 10,000+ counselled in 7 years")
 *  - v2 dossier Section 8.3
 */

export const homepageImpactStats: ImpactStat[] = [
  {
    value: "22,000+",
    label: "Participants Trained",
    note: "Cumulative since UDDAN launch · Dec 2016",
    source: "website-2024",
  },
  {
    value: "90+",
    label: "Documented Workshops",
    note: "Schools, colleges, plants, govt. offices",
    source: "this-audit",
  },
  {
    value: "15",
    label: "Years of Operation",
    note: "Registered Aug 2010 · Govt. of Jharkhand",
    source: "registration",
  },
  {
    value: "8",
    label: "States Covered",
    note: "UP · JH · BR · RJ · Delhi · TS · TN · OD",
    source: "website-2024",
  },
  {
    value: "12+",
    label: "PSU & Govt. Bodies",
    note: "IICM · Coal India · EIL · TCIL · BHEL · India Post · DMRC · CBSE",
    source: "this-audit",
  },
  {
    value: "300+",
    label: "Rural Jobs Created",
    note: "Across 3 supported start-ups in UP-East",
    source: "website-2024",
  },
  {
    value: "21+",
    label: "Schools Partnered",
    note: "CBSE · ICSE · State boards",
    source: "this-audit",
  },
  {
    value: "2",
    label: "Books Published",
    note: "By founder · on Amazon Kindle",
    source: "amazon-book-2017",
  },
];

/**
 * Extended set for the dedicated /impact page (in addition to the homepage 8).
 */
export const impactPageAdditional: ImpactStat[] = [
  {
    value: "8,500+",
    label: "First Cohort",
    note: "Participants trained in UDDAN's first 10 months",
    source: "blog-2017",
  },
  {
    value: "12+",
    label: "Colleges & Universities",
    note: "IIT Madras · DU (BCAS) · Poornima · MOP Vaishnav · ITM Gorakhpur",
    source: "this-audit",
  },
  {
    value: "3",
    label: "Start-ups Supported",
    note: "UP-East · seeded the 300+ rural jobs total",
    source: "website-2024",
  },
  {
    value: "300+",
    label: "Career Options",
    note: "Personality-matched in 20 minutes via UPCAT",
    source: "website-2024",
  },
];
