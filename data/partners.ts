import type { Partner } from "@/lib/types";

/**
 * Canonical partner list — 57 entries.
 *
 * Sources cross-referenced:
 *  - Section 6.6 of CLAUDE_CODE_PROMPT.md (Content Bible)
 *  - SVANT_assets/_reference/index.html clients section
 *  - SVANT_INDIA_UDDAN_Complete_Dossier_v2.md Section 4
 *  - Physical logo files synced into /public/logos/* by scripts/sync-assets.mjs
 *
 * Logo handling (per user override of original prompt):
 *  - If `logoSrc` is present, render the logo tile.
 *  - If `logoSrc` is absent, DO NOT render a wordmark tile. The partner appears
 *    only in the prose "Also engaged with…" list on the relevant section/page.
 *
 * Physical logo paths:
 *  - /public/logos/schools/   — 15 school logos
 *  - /public/logos/corporate/ — 9 corporate + PSU logos
 *  - /public/logos/colleges/  — 7 college + govt + higher-ed logos
 *
 * Note: the asset library grouped logos by where the original site filed them.
 * For semantic accuracy, `category` here reflects the Content Bible classification —
 * which may differ from the physical folder (e.g., IICM is `psu-govt` even though
 * its logo file lives under `corporate/`).
 */

export const partners: Partner[] = [
  // ─── A · GOVERNMENT & PSUs ────────────────────────────────────────────────
  {
    name: "IICM Ranchi · Coal India",
    shortName: "IICM Ranchi",
    logoSrc: "/logos/corporate/IICM-Logo.png",
    category: "psu-govt",
    badge: "Multi-year",
    featured: true,
    engagement:
      "Recurring three-day Project Management workshop annually since 2017; latest edition 4-6 March 2024.",
    source: "this-audit",
  },
  {
    name: "Engineers India Limited",
    shortName: "EIL",
    logoSrc: "/logos/corporate/EIL-Logo.png",
    category: "psu-govt",
    badge: "Navratna",
    engagement:
      "Sponsored UDDAN programme at Army Public School Gorakhpur.",
    source: "this-audit",
  },
  {
    name: "BHEL Noida",
    category: "psu-govt",
    engagement:
      "Engagement with Dr. Babulal, Executive Director — Corporate L&D.",
    source: "dossier-v2",
  },
  {
    name: "TCIL · Telecommunications Consultants India Ltd",
    shortName: "TCIL",
    logoSrc: "/logos/corporate/TCIL.jpg",
    category: "psu-govt",
    engagement: "3-day Behavioural Management training programme.",
    source: "this-audit",
  },
  {
    name: "India Post · Gorakhpur Region",
    shortName: "India Post",
    logoSrc: "/logos/corporate/India-Post-Logo.png",
    category: "psu-govt",
    engagement:
      "Quality Circle session; Critical Thinking training at Regional Office.",
    source: "this-audit",
  },
  {
    name: "India Post Payments Bank",
    shortName: "IPPB",
    category: "psu-govt",
    engagement:
      "Full Change Management coverage of IPPB-Gorakhpur rollout.",
    source: "dossier-v2",
  },
  {
    name: "Delhi Metro Rail Corporation",
    shortName: "DMRC",
    logoSrc: "/logos/corporate/DMRC-Logo.jpg",
    category: "psu-govt",
    engagement: "Client engagement.",
    source: "this-audit",
  },
  {
    name: "CBSE Head Office, Delhi",
    shortName: "CBSE",
    category: "psu-govt",
    engagement:
      "Coordination on the Psychometric Test for Critical Thinking.",
    source: "this-audit",
  },
  {
    name: "Delhi Government · Business Blasters Programme",
    shortName: "Delhi Govt. Business Blasters",
    category: "psu-govt",
    badge: "2 consec. yrs",
    engagement:
      "Founder Rashmi Ranjan served as Business Coach for Class 11-12; Certificate of Achievement awarded.",
    source: "this-audit",
  },
  {
    name: "Directorate of Higher Education, Delhi",
    shortName: "Dir. Higher Education, Delhi",
    logoSrc: "/logos/colleges/Dir-Of-Higher-Education-Delhi-logo.gif",
    category: "psu-govt",
    engagement: "Client engagement.",
    source: "this-audit",
  },
  {
    name: "NIF · Dept. of Science & Technology, GoI",
    shortName: "NIF · DST",
    category: "psu-govt",
    engagement:
      "Founder Rashmi Ranjan certified Trainer & Consultant of the National Innovation Foundation.",
    source: "this-audit",
  },
  {
    name: "Indian Defence",
    category: "psu-govt",
    engagement:
      "Symbolic engagement — UDDAN tribute on 72nd Independence Day.",
    source: "this-audit",
  },

  // ─── B · SCHOOLS (21) ─────────────────────────────────────────────────────
  {
    name: "Delhi Public School, Bokaro",
    shortName: "DPS Bokaro",
    logoSrc: "/logos/schools/DPS-Bokaro-Logo.jpg",
    category: "school",
    engagement: "Career Counselling for Class 12.",
    source: "this-audit",
  },
  {
    name: "Delhi Public School, Dhanbad",
    shortName: "DPS Dhanbad",
    category: "school",
    engagement:
      "Engagement with Principal K.B. Bhargava (interview series).",
    source: "dossier-v2",
  },
  {
    name: "Army Public School, Gorakhpur",
    shortName: "APS Gorakhpur",
    logoSrc: "/logos/schools/Army-GKP.jpg",
    category: "school",
    badge: "AIR 158",
    featured: true,
    engagement:
      "EIL-sponsored UDDAN programme; psychometric testing for Class 9-11; outcome: AIR 158, Rank 1 in Gorakhpur, among Top 1000 in India.",
    source: "this-audit",
  },
  {
    name: "St. Paul's School, Gorakhpur",
    shortName: "St. Paul's GKP",
    logoSrc: "/logos/schools/St.Pauls-Logo-GKP.gif",
    category: "school",
    engagement: "Teachers Training Programme.",
    source: "this-audit",
  },
  {
    name: "MGM Higher Secondary School, Bokaro Steel City",
    shortName: "MGM HSS",
    logoSrc: "/logos/schools/MGM-HSS-Logo.png",
    category: "school",
    engagement: "1-Day Teacher's Workshop.",
    source: "this-audit",
  },
  {
    name: "ABC Public School, Gorakhpur",
    shortName: "ABC Public",
    logoSrc: "/logos/schools/ABC-Public-School-Logo.jpg",
    category: "school",
    engagement: "Training on Critical Thinking for students.",
    source: "this-audit",
  },
  {
    name: "Air Force School",
    shortName: "Air Force School",
    logoSrc: "/logos/schools/Airforce-School-Logo.jpg",
    category: "school",
    engagement: "Client engagement.",
    source: "this-audit",
  },
  {
    name: "CHS, Gorakhpur",
    shortName: "CHS Gorakhpur",
    logoSrc: "/logos/schools/CHS-Logo.jpg",
    category: "school",
    engagement:
      "3-hour Advance Programme in Change Management; Director J.P. Sethi interviewed.",
    source: "this-audit",
  },
  {
    name: "Evergreen World School, Gorakhpur",
    shortName: "Evergreen World",
    logoSrc: "/logos/schools/Evergreen-World-School-GKP.jpg",
    category: "school",
    engagement: "UDDAN Documentary.",
    source: "this-audit",
  },
  {
    name: "Gorakhpur Public School",
    shortName: "Gorakhpur Public",
    logoSrc: "/logos/schools/Gorakhpur-Public-School-Logo-GKP.gif",
    category: "school",
    engagement: "Client engagement.",
    source: "this-audit",
  },
  {
    name: "King's Eden International School, Mau",
    shortName: "King's Eden Int'l",
    logoSrc: "/logos/schools/Kings-Eden-International-School-Logo.jpg",
    category: "school",
    engagement: "Documentary on doctor-couple initiative, UP-East.",
    source: "this-audit",
  },
  {
    name: "Lotus Public School",
    shortName: "Lotus Public",
    logoSrc: "/logos/schools/Lotus-Public-School.jpg",
    category: "school",
    engagement: "Client engagement.",
    source: "this-audit",
  },
  {
    name: "Navals National Academy, Kushumi-Gorakhpur",
    shortName: "Navals National Academy",
    logoSrc: "/logos/schools/Navalas-GKP.jpg",
    category: "school",
    engagement:
      "Video coverage; Principal Anil Kumar Pandey.",
    source: "this-audit",
  },
  {
    name: "Royal Academy",
    shortName: "Royal Academy",
    logoSrc: "/logos/schools/Royal-Academy.jpg",
    category: "school",
    engagement: "Client engagement.",
    source: "this-audit",
  },
  {
    name: "Sanskriti Public School, Gorakhpur",
    shortName: "Sanskriti Public",
    logoSrc: "/logos/schools/Sanskriti-School-GKP.jpg",
    category: "school",
    engagement: "Documentary + Leadership session.",
    source: "this-audit",
  },
  {
    name: "RBT Vidyalaya",
    shortName: "RBT Vidyalaya",
    logoSrc: "/logos/schools/RBT-Vidyalaya.png",
    category: "school",
    engagement: "Innovation in Institutional Leadership episode.",
    source: "this-audit",
  },
  {
    name: "Mission Academy, Basti",
    shortName: "Mission Academy",
    category: "school",
    engagement:
      "Teacher Training + Student Workshop (Class 8-11); Principal Ms. Kushlawati Chaudhary.",
    source: "dossier-v2",
  },
  {
    name: "JP Education Academy, Gorakhpur",
    shortName: "JP Education Academy",
    logoSrc: "/logos/colleges/JP-Education-Academy.png",
    category: "school",
    engagement:
      "Teacher's Psychometric Test + Career Counselling Session.",
    source: "this-audit",
  },
  {
    name: "Dharmodaya Vidya Vihar Inter College",
    shortName: "Dharmodaya Vidya Vihar",
    category: "school",
    engagement:
      "1-Day Classroom Management Workshop as per NEP 2020.",
    source: "this-audit",
  },
  {
    name: "S.S.B Senior Secondary School, Kauriram",
    shortName: "S.S.B Kauriram",
    category: "school",
    engagement:
      "6-hour Effective Leadership Workshop for Administrators (covered June 2024).",
    source: "this-audit",
  },
  {
    name: "Sampark20 Schools (consortium)",
    shortName: "Sampark20",
    category: "school",
    engagement:
      "Inter-State / Inter-School competition (UDDAN National School News Bulletin).",
    source: "this-audit",
  },

  // ─── C · COLLEGES & UNIVERSITIES (12) ─────────────────────────────────────
  {
    name: "Indian Institute of Technology, Madras",
    shortName: "IIT Madras",
    logoSrc: "/logos/colleges/IIT-Madras-Logo.png",
    category: "college",
    badge: "Intern rec.",
    featured: true,
    engagement:
      "Recommended intern Mr. Prateek B., B.Tech Aerospace Engineering.",
    source: "this-audit",
  },
  {
    name: "Indian Institute of Technology, Kanpur",
    shortName: "IIT Kanpur",
    category: "college",
    engagement:
      "UDDAN Expert Psychologist holds a Ph.D. from IIT Kanpur with 30+ years of practice.",
    source: "this-audit",
  },
  {
    name: "Indian Institute of Management, Indore",
    shortName: "IIM Indore",
    category: "college",
    engagement:
      "Founder Rashmi Ranjan spoke at IIM Indore's French Day event.",
    source: "this-audit",
  },
  {
    name: "University of Denver, USA",
    shortName: "U. Denver",
    category: "college",
    engagement:
      "Founder engaged with the University of Denver's Internationalisation Week.",
    source: "this-audit",
  },
  {
    name: "Poornima University, Jaipur",
    shortName: "Poornima University",
    logoSrc: "/logos/colleges/Poornima-Group.png",
    category: "college",
    engagement:
      "Electricity Generation through Waste Management programme.",
    source: "this-audit",
  },
  {
    name: "Bhaskaracharya College of Applied Sciences, University of Delhi",
    shortName: "BCAS (DU)",
    category: "college",
    engagement:
      "1-Day Women Empowerment Workshop + Women Development Cell webinar on post-pandemic opportunities for women.",
    source: "this-audit",
  },
  {
    name: "MOP Vaishnav College for Women, Chennai",
    shortName: "MOP Vaishnav",
    logoSrc: "/logos/colleges/MOP-Vaishnav-college-for-Women.jpg",
    category: "college",
    engagement: "Client engagement.",
    source: "this-audit",
  },
  {
    name: "Dr. MPS Group of Institutions",
    shortName: "Dr. MPS Group",
    logoSrc: "/logos/colleges/Dr.MPS-Group-Of-Institutions.png",
    category: "college",
    engagement: "Client engagement.",
    source: "this-audit",
  },
  {
    name: "ITM Gorakhpur",
    shortName: "ITM Gorakhpur",
    logoSrc: "/logos/colleges/ITM-Gorakhpur.png",
    category: "college",
    engagement: "Client engagement.",
    source: "this-audit",
  },
  {
    name: "Pharmacy College, Azamgarh",
    shortName: "Pharmacy College Azamgarh",
    category: "college",
    engagement:
      "Change Management for Pharma Industry + Gender Compatibility Live Exercise.",
    source: "this-audit",
  },
  {
    name: "California University, USA",
    shortName: "California University",
    category: "college",
    engagement:
      "Mentee Abhishek (Tesla Coil project) went on to study there.",
    source: "this-audit",
  },
  {
    name: "IIIT Kolkata",
    shortName: "IIIT Kolkata",
    category: "college",
    engagement: "Founder Rashmi Ranjan's alma mater — first batch, 2000.",
    source: "this-audit",
  },

  // ─── D · CORPORATE & INDUSTRY (7) ─────────────────────────────────────────
  {
    name: "HOPE Bank",
    shortName: "HOPE Bank",
    logoSrc: "/logos/corporate/HOPE-Group-logo.jpg",
    category: "corporate",
    badge: "2017",
    engagement: "7-Day Corporate Training Programme, 2017.",
    source: "this-audit",
  },
  {
    name: "India Glycols Limited",
    shortName: "India Glycols",
    logoSrc: "/logos/corporate/IGL-GKP.png",
    category: "corporate",
    engagement:
      "Change Management Workshop at the IGL Plant, Gorakhpur.",
    source: "this-audit",
  },
  {
    name: "Gallantt Ispat Ltd",
    shortName: "Gallantt Ispat",
    category: "corporate",
    badge: "2025",
    featured: true,
    engagement:
      "1-Day Leadership Workshop 'Managing Yourself' for mid-management and emerging leaders, 2025.",
    source: "this-audit",
  },
  {
    name: "Sakata Inx India",
    shortName: "Sakata Inx",
    logoSrc: "/logos/corporate/Sakata-Inx-India-Logo.png",
    category: "corporate",
    engagement: "Client engagement.",
    source: "this-audit",
  },
  {
    name: "Dexler",
    shortName: "Dexler",
    logoSrc: "/logos/corporate/Dexler-Logo.png",
    category: "corporate",
    engagement: "Client engagement.",
    source: "this-audit",
  },
  {
    name: "WealthTech App · Gurugram",
    shortName: "WealthTech (anon.)",
    category: "corporate",
    badge: "2024",
    engagement:
      "Senior recruiting partnership for a leading WealthTech app — December 2024.",
    source: "iimjobs-2024",
  },
  {
    name: "OTT / Audio Platforms",
    shortName: "OTT / Audio",
    category: "corporate",
    badge: "2026",
    engagement:
      "Talent partnership across the audio/OTT ecosystem (Kuku FM, Pocket FM, Pratilipi, Storytel, Reel Saga, Dramabox, StoryBox, Story TV) — February 2026.",
    source: "iimjobs-2026",
  },

  // ─── E · CIVIC, NGO & COMMUNITY (5) ───────────────────────────────────────
  {
    name: "Sri Radha Baba Gaw Sewa Sansthan, Gorakhpur",
    shortName: "Sri Radha Baba Gaw Sewa",
    category: "civic",
    engagement:
      "Cow protection and dairy management partner — Rashmi Ranjan serves as CEO.",
    source: "this-audit",
  },
  {
    name: "National Educational Society (Regd. 1909)",
    shortName: "National Educational Society",
    category: "civic",
    engagement:
      "Parent of RBTC, where Rashmi Ranjan holds a leadership role.",
    source: "this-audit",
  },
  {
    name: "Gurjar Society, Rajasthan",
    shortName: "Gurjar Society",
    category: "civic",
    engagement:
      "Community Marriage Programme 2018 — 36 couples, Rajasthan.",
    source: "this-audit",
  },
  {
    name: "Shri Sadguru Datta Dharmik Evam Paramarthik Trust, Indore",
    shortName: "Sadguru Datta Trust",
    category: "civic",
    engagement:
      "Bhaiyyu Maharaj's trust — interaction at TOI World Humanitarian Day 2013.",
    source: "this-audit",
  },
  {
    name: "Times of India",
    shortName: "Times of India",
    category: "civic",
    engagement:
      "Invited participation at TOI World Humanitarian Day 2013 (TOI 175 years celebration), India International Center, New Delhi.",
    source: "this-audit",
  },
];

// ─── Helpers ────────────────────────────────────────────────────────────────

export const partnersByCategory = (category: Partner["category"]) =>
  partners.filter((p) => p.category === category);

export const partnersWithLogos = (category?: Partner["category"]) =>
  partners.filter(
    (p) => p.logoSrc && (category ? p.category === category : true),
  );

export const partnersWithoutLogos = (category?: Partner["category"]) =>
  partners.filter(
    (p) => !p.logoSrc && (category ? p.category === category : true),
  );

export const featuredPartners = () => partners.filter((p) => p.featured);

export const categoryLabels: Record<Partner["category"], string> = {
  "psu-govt": "Government & PSUs",
  school: "Schools",
  college: "Colleges & Universities",
  corporate: "Corporate & Industry",
  civic: "Civic, NGO & Community",
};
