/**
 * Open roles + paid internships at SVANT India.
 *
 * Source: iimjobs.com active listings (verified from v2 dossier §3.5).
 * The two senior roles below have been posted under the SVANT recruiter
 * profile in Dec 2024 and Feb 2026 respectively.
 */

export interface Role {
  slug: string;
  title: string;
  kind: "leadership" | "internship" | "operations";
  function: string;
  location: string;
  experience: string;
  posted: string;
  status: "active" | "closed" | "rolling";
  /** External application URL — usually iimjobs.com. */
  applyUrl?: string;
  /** Short headline summary for the listing. */
  summary: string;
  /** Full description rendered on the detail page. */
  description: string;
  requirements: string[];
  /** Specific compensation guidance, if disclosed. */
  compensation?: string;
}

export const roles: Role[] = [
  {
    slug: "gm-business-strategy-wealthtech",
    title: "General Manager — Business Strategy",
    kind: "leadership",
    function: "Business Strategy · WealthTech",
    location: "Gurgaon / Gurugram",
    experience: "8 — 10 years",
    posted: "December 2024",
    status: "active",
    applyUrl: "https://www.iimjobs.com",
    summary:
      "Senior strategy role at a leading WealthTech app — covering SIPs, mutual funds, and insurance-navigation product lines. Requires IIM / ISB / FMS / MDI background.",
    description: `Lead the business-strategy function at a leading WealthTech application — owning the strategic roadmap for the SIP, mutual fund and insurance-navigation product lines. The role partners closely with the founders on go-to-market, partnerships, and the next phase of the product's growth.

This is a senior, India-domestic role with significant agency and a small senior team to coordinate across. SVANT is the executive-search partner; the hiring institution is one of India's better-funded WealthTech platforms (named privately during the conversation).`,
    requirements: [
      "8-10 years of business strategy experience, ideally in fintech / wealth management",
      "MBA from IIM / ISB / FMS / MDI (mandatory per the posting)",
      "Demonstrated ownership of P&L, partnerships, or category strategy",
      "Comfort with founder-led environments and fast iteration",
    ],
    compensation: "Competitive at the GM band for funded WealthTechs in India",
  },
  {
    slug: "head-content-programming-ott-audio",
    title: "Head — Content & Programming",
    kind: "leadership",
    function: "Content & Programming · Audio/OTT",
    location: "Mumbai",
    experience: "12 — 15 years",
    posted: "February 2026",
    status: "active",
    applyUrl: "https://www.iimjobs.com",
    summary:
      "Senior content leadership role across the audio/OTT ecosystem. Client universe includes Kuku FM, Pocket FM, Pratilipi, Storytel, Reel Saga, Dramabox, StoryBox, Story TV.",
    description: `Own the content and programming strategy for a senior audio/OTT mandate placed by SVANT. The role spans original content commissioning, programming calendar, licensed-content curation, and creator-network development across the Indian audio and OTT landscape.

The named client universe includes Kuku FM, Pocket FM, Pratilipi, Storytel, Reel Saga, Dramabox, StoryBox and Story TV — the specific hiring institution is named during the interview round. SVANT is the executive-search partner.`,
    requirements: [
      "12-15 years of senior content / programming leadership in audio, OTT or publishing",
      "Track record commissioning original IP and managing content P&Ls",
      "Network across creators, agencies, and IP holders",
      "Located or willing to relocate to Mumbai",
    ],
    compensation: "Senior-band; specific package discussed during the process",
  },
  {
    slug: "uddan-workshop-intern",
    title: "UDDAN Workshop Intern (paid)",
    kind: "internship",
    function: "Field operations · Workshops",
    location: "UP-East · Bihar · Delhi-NCR",
    experience: "Undergraduate / fresh graduate",
    posted: "Rolling",
    status: "rolling",
    summary:
      "Paid internship inside the UDDAN delivery team — workshop logistics, on-site coordination, post-event audit. Strong fit for under- and recently-graduated candidates curious about behavioural training.",
    description: `Work inside SVANT's UDDAN delivery team for a defined internship period (typically 3-6 months). The intern joins the on-site workshop crew — handling logistics, materials, attendance, partner coordination, and post-event audit data collection.

Past interns have included a B.Tech Aerospace student from IIT Madras and a Class XI student who went on to study at California University after the Tesla Coil project. The internship is paid; the stipend depends on city and role scope.`,
    requirements: [
      "Undergraduate, recently graduated, or final-semester student",
      "Willingness to travel within UP-East, Bihar or Delhi-NCR",
      "Strong written English; conversational Hindi a plus",
      "Curiosity about behavioural training, education, or rural development",
    ],
    compensation: "Stipend; specific amount depends on city and role scope",
  },
  {
    slug: "utthan-field-researcher",
    title: "UTTHAN Field Researcher (paid)",
    kind: "internship",
    function: "Research · Women's Empowerment",
    location: "UP-East · Bihar · Rajasthan",
    experience: "Undergraduate / postgraduate research",
    posted: "Rolling",
    status: "rolling",
    summary:
      "Paid internship inside UTTHAN field operations — SHG interviews, community-marriage programme data, women's safety drive audit. Strong fit for social-science researchers.",
    description: `Join the UTTHAN field-research team for a 3-6 month engagement. The role spans self-help-group formation work in rural Bihar and UP-East, the LADO chapter expansion (Rajasthan and beyond), and women's safety drives in the SVANT field network.

This is a paid internship with structured supervision. Research outputs may contribute to SVANT publications and the insights archive.`,
    requirements: [
      "Background in social sciences, public health, gender studies, or rural development",
      "Willingness to travel and stay in field locations for weeks at a time",
      "Strong qualitative-research skills; familiarity with SHG dynamics a plus",
      "Conversational Hindi mandatory; regional dialects helpful",
    ],
    compensation: "Stipend + field travel covered",
  },
];

export function roleBySlug(slug: string) {
  return roles.find((r) => r.slug === slug);
}
