/**
 * Detail content for each case study, keyed by slug.
 * Consumed by `/case-studies/[slug]/page.tsx`.
 *
 * All content traces back to Content Bible §6.6 + v2 dossier §4.
 * Quotes are paraphrased descriptions of documented engagements — never
 * fabricated direct attributions. Real quotes can replace these once the
 * trust provides written confirmations from the named individuals.
 */

export interface CaseStudyDetail {
  slug: string;
  partner: string;
  timeline: string;
  scope: string[];
  outcomes: string[];
  narrative: string;
  /** Optional logo to display in the hero. Path under /public/logos/* */
  partnerLogo?: string;
  /** Optional related photo paths under /public/images/* */
  photos?: string[];
  /** Eligibility for relevant nearby projects/programmes. */
  programme?: "USBP" | "USDP" | "UCMP" | "UPCAT" | "UTTHAN" | "PEHCHAN" | "LADO";
}

export const caseStudyDetails: Record<string, CaseStudyDetail> = {
  "iicm-coal-india": {
    slug: "iicm-coal-india",
    partner: "IICM Ranchi · Indian Institute of Coal Management",
    timeline: "Recurring annually since 2017 · latest 4–6 March 2024",
    scope: [
      "3-day Project Management workshop, delivered annually at IICM Ranchi",
      "1-day Quality Circle session (delivered separately)",
      "Multi-cohort facilitation across Coal India training tracks",
      "Behavioural training threaded into the technical curriculum",
    ],
    outcomes: [
      "Seven consecutive years of repeat engagement",
      "Workshop format adopted across IICM Ranchi training tracks",
      "Mr. S.N. Singh (Executive Director, IICM) interviewed on the programme",
    ],
    narrative: `<p>The IICM Ranchi engagement is UDDAN's longest-running PSU partnership. It began in 2017 with a one-off Project Management workshop, was renewed annually, and has now become a fixture of the IICM training calendar. The most recent edition was delivered 4-6 March 2024.</p>
<p>What makes the partnership work is the audit loop. Each year, the workshop's curriculum is adjusted against the outcomes of the previous year — measured against IICM's own training metrics for the cohorts that went through the programme.</p>
<p>Mr. S.N. Singh, Executive Director of IICM, was interviewed for the SVANT video archive on the rationale for sustaining a multi-year behavioural-training partnership in a technical training institution.</p>`,
    programme: "UCMP",
    partnerLogo: "/logos/corporate/IICM-Logo.png",
  },

  "army-public-school-gorakhpur": {
    slug: "army-public-school-gorakhpur",
    partner: "Army Public School, Gorakhpur",
    timeline: "EIL-sponsored UDDAN intervention",
    scope: [
      "Psychometric testing for Class 9-11 cohorts",
      "Teacher training programme",
      "Effective Leadership for School Administrators workshop",
      "Career counselling tied to UPCAT methodology",
    ],
    outcomes: [
      "AIR 158 — academic outcome among the partnered cohort",
      "Rank 1 in Gorakhpur, Top 1000 in India",
      'SVANT documentary "Episode 2" produced on the engagement',
    ],
    narrative: `<p>Engineers India Limited — a Navratna PSU — sponsored a full-spectrum UDDAN engagement at Army Public School, Gorakhpur. The intervention was sequenced over an academic year: psychometric baselines for Class 9-11, teacher training, an Effective Leadership module for administrators, and structured career-counselling sessions for Class 12.</p>
<p>The school's subsequent academic performance — AIR 158, Rank 1 in Gorakhpur, within Top 1000 in India — is one of the outcomes USBP measures against. Episode 2 of the SVANT documentary series covers the engagement.</p>
<p>The case has since become a reference engagement for other CBSE-affiliated schools considering similar interventions, and is anchored on the EIL-sponsorship model — where a Navratna PSU underwrites the cost of a school engagement in its catchment.</p>`,
    programme: "USBP",
    partnerLogo: "/logos/schools/Army-GKP.jpg",
  },

  "bhaskaracharya-college-du": {
    slug: "bhaskaracharya-college-du",
    partner: "Bhaskaracharya College of Applied Sciences, University of Delhi",
    timeline: "1-day workshop + follow-up webinar series",
    scope: [
      "1-Day Women Empowerment Workshop in collaboration with the Women Development Cell",
      "Follow-up webinar series on post-pandemic women's career opportunities",
      "Faculty engagement on women-in-STEM continuity",
    ],
    outcomes: [
      "Ongoing collaboration with the Women Development Cell",
      "Multi-event sequencing rather than a one-off engagement",
      "BCAS model adopted as a reference for other DU colleges considering UDDAN",
    ],
    narrative: `<p>SVANT's engagement with Bhaskaracharya College of Applied Sciences began with a one-day Women Empowerment Workshop at the Dwarka campus. The workshop was delivered in collaboration with the Women Development Cell (WDC) — and the WDC subsequently invited SVANT back for a follow-up webinar series focused on post-pandemic career opportunities for women.</p>
<p>USDP's strength is sequencing — engagements typically open with one high-trust event and then expand into structured multi-month programmes when the institution sees the format works. The BCAS model is now used as a reference for other DU colleges considering UDDAN.</p>`,
    programme: "USDP",
  },

  "gallantt-ispat-2025": {
    slug: "gallantt-ispat-2025",
    partner: "Gallantt Ispat Ltd",
    timeline: "1-day leadership workshop · 2025",
    scope: [
      '"Managing Yourself" — 1-day leadership intensive',
      "Designed for mid-management and emerging leaders",
      "Self-management as the basis for organisational leadership",
    ],
    outcomes: [
      "Single-day format scaled to the plant's operational rhythm",
      "Mid-management cohort participated end-to-end",
      "Designed for replication across other plants in the group",
    ],
    narrative: `<p>The Gallantt Ispat engagement (2025) was delivered as a single-day leadership intensive titled "Managing Yourself" — built specifically for mid-management and emerging leaders inside the plant.</p>
<p>The thesis of the workshop is operational: that self-management — time, attention, energy — is the precondition for organisational leadership. The 1-day format was a deliberate choice — it fits inside a plant's operational rhythm without requiring extended off-site time for cohort members.</p>
<p>The workshop's modular design makes it replicable across other plants in the Gallantt group, and the engagement is one of UCMP's reference cases for emerging-leader development in the iron-and-steel sector.</p>`,
    programme: "UCMP",
  },

  "india-post-payments-bank": {
    slug: "india-post-payments-bank",
    partner: "India Post Payments Bank · Gorakhpur Regional Office",
    timeline: "Multi-track engagement · IPPB-Gorakhpur rollout",
    scope: [
      "Full Change Management coverage of the IPPB-Gorakhpur rollout",
      "1-day Critical Thinking training at India Post Regional Office",
      "Quality Circle session at India Post, Gorakhpur Region",
    ],
    outcomes: [
      "Region-wide coverage across the Gorakhpur postal network",
      "Critical Thinking module integrated into ongoing IPPB training",
      "Multi-touchpoint engagement model replicable in other regions",
    ],
    narrative: `<p>The India Post Payments Bank engagement combined three distinct UDDAN modules into a single region-wide intervention: a full Change Management Project covering the IPPB-Gorakhpur rollout, a 1-day Critical Thinking training at the India Post Regional Office, and a Quality Circle session for the India Post operational team in the same region.</p>
<p>The engagement format is now a reference for multi-touchpoint government interventions — where the institution being served is in the middle of a structural rollout (in this case, the new payments-bank arm) and needs behavioural training that spans the rollout itself, the underlying postal operations, and the field-facing teams.</p>`,
    programme: "UCMP",
    partnerLogo: "/logos/corporate/India-Post-Logo.png",
  },

  "lado-rural-women": {
    slug: "lado-rural-women",
    partner: "Gurjar Society · Rajasthan",
    timeline: "Community Marriage Programme · 2018",
    scope: [
      "Self-help group formation across participating villages",
      "Micro-entrepreneurship and financial-literacy training",
      "Community Marriage Programme — 36 couples married in a single community-led ceremony",
      "Economic groundwork: stipends, market access pipelines, post-event SHG continuity",
    ],
    outcomes: [
      "36 couples married in a community-led format",
      "Reduced dowry-debt burden on participating rural families",
      "LADO chapter framework refined and now portable to other districts",
    ],
    narrative: `<p>In 2018, SVANT partnered with the Gurjar Society in Rajasthan on a community-led marriage programme. The headline number — 36 couples married in a single community-led ceremony — sits on top of months of women-led economic groundwork: SHGs formed, financial-literacy modules run, and stipends arranged through the partnering society.</p>
<p>The community-marriage format is itself a women-empowerment instrument. It collapses the dowry-and-display economics that put rural families into debt and replaces them with a peer-supported ceremony in which women's economic agency is the precondition, not the afterthought.</p>
<p>LADO continues to seed similar cohorts across Rajasthan, Bihar and UP-East. The work has not been scaled into a national programme — the design is district-specific by intent — but the framework is now portable to any community partner willing to anchor the economic groundwork.</p>`,
    programme: "LADO",
  },
};

export const caseStudyDetailBySlug = (slug: string) => caseStudyDetails[slug];
