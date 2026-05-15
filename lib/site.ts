/**
 * Site-wide constants — verified against the Content Bible (Section 6 of CLAUDE_CODE_PROMPT.md).
 * Never invent values here. If a value is not in the Bible or `00_facts-supplement.md`, leave it null and flag.
 */

export const site = {
  name: "Surya Veena Adarsh Niketan Trust",
  shortName: "SVANT India",
  tagline: "Change Management For All",
  // Verified Hindi tagline (RBTC slogan via founder's LinkedIn).
  hindiTagline: "शिक्षा पर सबका अधिकार है, निर्धनता बाधा नहीं बनेगी",
  hindiTaglineEnglish:
    "Everyone has the right to education; poverty shall not be an obstacle.",
  founded: "August 2010",
  yearsActive: 15,
  registration: "Registered under Government of Jharkhand",
  url: "https://www.svantindia.org.in",

  // Offices
  offices: {
    registeredHO: {
      label: "Registered Head Office",
      address:
        "Vill. Arara Garh, P.O. Dharhara, P.S. Hajipur Sadar, District Vaishali, Bihar — 844117",
      since: "December 2016",
    },
    originalHO: {
      label: "Original Registered Office",
      address: "Bokaro Steel City, Jharkhand",
      since: "August 2010",
    },
    delhi: {
      label: "Delhi Branch",
      address: "Block C6 B/71, Ground Floor, Janakpuri, New Delhi — 110058",
    },
  },

  // Regional presence (from Content Bible)
  regions: [
    "Secunderabad",
    "Dhanbad",
    "Odisha",
    "Patna",
    "Gorakhpur",
    "Azamgarh",
    "Mau",
    "Jaipur",
    "New Delhi",
  ],

  // States covered (8 — from website-2024)
  statesCovered: 8,

  // Verified contact channels
  contact: {
    phones: [
      "+91 7034 777 277",
      "+91 7233 977 770",
      "+91 9304 706 012",
    ],
    emails: [
      "rashmiranjan@svantindia.org.in",
      "shaliniranjan@svantindia.org.in",
    ],
  },

  // Public social channels (verified URLs from v2 dossier)
  social: {
    facebookPage: "https://www.facebook.com/SVANTIndia/",
    facebookGroup: "https://www.facebook.com/groups/199679333411964/",
    linkedinOrg:
      "https://in.linkedin.com/company/surya-veena-adarsh-niketan-trust",
    linkedinRashmi: "https://www.linkedin.com/in/rashmi-ranjan-b796169/",
    linkedinShalini: "https://www.linkedin.com/in/shalini-ranjan-ba88a214/",
    youtube: "https://www.youtube.com/channel/UCUW4673Mmtb_IRIlr7S5UFg",
    legacyBlog: "https://svantindia.blogspot.com",
    amazonAuthor: "https://www.amazon.in/Books-Rashmi-Ranjan/s",
  },

  // Authorised operational domains
  domains: [
    "Education",
    "Health Management",
    "Skill Development",
    "Environmental Protection",
    "Women Empowerment",
    "Rural Management",
  ],
} as const;

export type DataSource =
  | "website-2024"
  | "linkedin-founder-2024"
  | "blog-2017"
  | "amazon-book-2017"
  | "dossier-v2"
  | "iimjobs-2024"
  | "iimjobs-2026"
  | "registration"
  | "this-audit";
