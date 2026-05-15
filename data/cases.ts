import type { CaseStudy } from "@/lib/types";

/**
 * Six anchor case studies from documented SVANT engagements 2017-2025.
 * Each one's individual page lives at `/case-studies/<slug>`.
 *
 * Sources: Content Bible §6.6 + v2 dossier §4.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: "iicm-coal-india",
    category: "PSU · Coal India",
    title: "Project Management for Coal Industry · IICM Ranchi",
    meta: "Recurring three-day workshop delivered annually since 2017 at the flagship training institute of Coal India Ltd. Most recent edition: 4–6 March 2024.",
    statValue: "7-year",
    statLabel: "Repeat partnership",
    featured: true,
  },
  {
    slug: "army-public-school-gorakhpur",
    category: "School · CBSE / Defence",
    title:
      "Behaviour, leadership & outcomes at Army Public School, Gorakhpur",
    meta: "EIL-sponsored UDDAN intervention. Psychometric testing for Class 9–11; teacher training; leadership documentaries.",
    statValue: "AIR 158",
    statLabel: "Rank 1 in Gorakhpur, among Top 1000 in India",
    featured: true,
  },
  {
    slug: "bhaskaracharya-college-du",
    category: "College · Delhi University",
    title: "Women Empowerment at Bhaskaracharya College, Dwarka",
    meta: "One-day workshop with the Women Development Cell; subsequent webinar on women's career opportunities in the post-pandemic era.",
    statValue: "2 yrs",
    statLabel: "Ongoing collaboration · DU",
  },
  {
    slug: "gallantt-ispat-2025",
    category: "Industry · Iron & Steel",
    title:
      "\"Managing Yourself\" — Leadership Workshop at Gallantt Ispat",
    meta: "A one-day intensive for mid-management and emerging leaders, focused on self-management as the basis for organisational leadership. Delivered 2025.",
    statValue: "1 day",
    statLabel: "Mid-management cohort · 2025",
  },
  {
    slug: "india-post-payments-bank",
    category: "Government · Postal",
    title: "India Post Payments Bank · Change Management Project",
    meta: "Full Change Management coverage of IPPB-Gorakhpur rollout, plus a 1-day Critical Thinking training at India Post Regional Office.",
    statValue: "Region-wide",
    statLabel: "Gorakhpur postal region",
  },
  {
    slug: "lado-rural-women",
    category: "Rural · Women",
    title: "LADO — Rural Women's Self-Employment Initiative",
    meta: "Under Project UTTHAN. Self-help group formation, micro-entrepreneurship training, and the Gurjar Society Community Marriage Programme (36 couples, Rajasthan, 2018).",
    statValue: "36+",
    statLabel: "Couples married · community-led",
  },
];

export function caseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
