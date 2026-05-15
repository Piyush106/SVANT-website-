import type { Insight } from "@/lib/types";

/**
 * Insight previews — title + excerpt + byline for the listing surfaces.
 * The actual long-form bodies land as MDX under `content/insights/` in Phase 4.
 *
 * Source: the live svantindia.blogspot.com archive (2011-2020).
 */
export const insights: Insight[] = [
  {
    slug: "why-uddan-is-a-necessity",
    category: "Change Management",
    title:
      "Why \"UDDAN\" is a necessity for Education, Corporate & Government India",
    excerpt:
      "A founder's note on India's growing underemployment, the breakdown of conventional training, and why change management must become the default literacy of every institution.",
    date: "October 2017",
    bucket: "Founder",
    author: "Rashmi Ranjan",
    featured: true,
  },
  {
    slug: "rice-bran-oil-jewel",
    category: "Research · Health",
    title: "The Jewel in the Crown of Edible Oils: Rice Bran",
    excerpt:
      "Dr. R.B. Dubey · UDDAN Guest Expert · on rice bran oil's unique antioxidants and its preventive role in coronary disease, cancer and skin conditions.",
    date: "October 2017",
    bucket: "UTTHAN",
    author: "Dr. R.B. Dubey",
  },
  {
    slug: "bio-diesel-from-oleaginous-yeast",
    category: "Research · Environment",
    title: "Emerging Trends: Bio-Diesel Extraction from Oleaginous Yeast",
    excerpt:
      "A practical look at community-based bio-diesel as an alternative to petroleum diesel and a vehicle for rural energy security. Part of Project PEHCHAN.",
    date: "October 2017",
    bucket: "PEHCHAN",
    author: "Dr. R.B. Dubey",
  },
  {
    slug: "change-management-aatmanirbhar-bharat",
    category: "Commentary · Society",
    title: "Why Change Management is Compulsory for Aatmanirbhar Bharat",
    excerpt:
      "A 2020 founder's note linking national self-reliance to the institutional behaviour change SVANT has been delivering since 2016.",
    date: "September 2020",
    bucket: "UDDAN",
    author: "Rashmi Ranjan",
  },
  {
    slug: "debacle-of-life-book",
    category: "Books · Founder",
    title: '"Debacle of Life: A Journey of a Futurist"',
    excerpt:
      "The first book in the Change Management For All series — exploring the grey areas of human downfall and offering practical tools for personal renewal.",
    date: "2017 · Amazon Kindle",
    bucket: "Founder",
    author: "Rashmi Ranjan",
  },
  {
    slug: "arsenic-in-water-paper",
    category: "Research · Public Health",
    title: "Arsenic in Water: An International Conference Paper",
    excerpt:
      "Abstract of Dr. R.B. Dubey's paper presentation on arsenic contamination, its sources, and public-health implications for rural India.",
    date: "October 2017",
    bucket: "UTTHAN",
    author: "Dr. R.B. Dubey",
  },
  {
    slug: "cholesterol-lowering-rice-bran-oil",
    category: "Research · Health",
    title: "The Cholesterol-Lowering Effect of Rice Bran Oil",
    excerpt:
      "Follow-up research note (Nov 2017) on RBO's measurable effect on serum cholesterol, with implications for community-level dietary intervention.",
    date: "November 2017",
    bucket: "UTTHAN",
    author: "Dr. R.B. Dubey",
  },
  {
    slug: "world-humanitarian-day-2013",
    category: "Field Note · 2013",
    title: "World Humanitarian Day — Times of India, India International Center",
    excerpt:
      "On the 175-years TOI panel with Bhaiyyu Maharaj, Mrs. Meenakshi Lekhi and Mr. S.D. Sharma — a conversation on rebuilding post-disaster Uttarakhand.",
    date: "August 2013",
    bucket: "Founder",
    author: "Rashmi Ranjan",
  },
];

export const featuredInsights = () => insights.filter((i) => i.featured);

export function insightBySlug(slug: string) {
  return insights.find((i) => i.slug === slug);
}
