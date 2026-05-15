import type { AwardEntry } from "@/lib/types";

/**
 * Verified awards & recognitions. Year deliberately left absent where the
 * exact year isn't in the public record — see HANDOFF.md "things we need
 * from the SVANT team" item #8.
 */
export const awards: AwardEntry[] = [
  {
    name: "Asian Education Award",
    issuer:
      "Innovative Teacher of the Year — for UDDAN's success across schools and colleges in UP & Delhi.",
    category: "Founder · Recognition",
  },
  {
    name: "Rotary Youth Leadership Award",
    issuer:
      "Recipient — awarded for sustained leadership in youth development and community service.",
    category: "Founder · Recognition",
  },
  {
    name: "UP & Delhi Govt. Recommendation",
    issuer:
      "For UDDAN's deployment across schools and colleges in both states.",
    category: "Government Recommendation",
  },
  {
    name: "NIF · DST Certified Consultant",
    issuer:
      "National Innovation Foundation, Dept. of Science & Technology, Govt. of India.",
    category: "Government of India",
  },
  {
    name: "CBSE Head Office Coordination",
    issuer:
      "Critical Thinking Psychometric Test rolled out for students, teachers and parents.",
    category: "Education · CBSE",
  },
  {
    name: "World Bank · Public Procurement",
    issuer:
      "Founder · Certificate of Accomplishment, The World Bank Group Public Procurement Programme.",
    category: "International",
  },
  {
    name: "Business Blasters · Delhi Govt.",
    issuer:
      "Certificate of Achievement as Business Coach for Class 11 & 12 students — two consecutive years.",
    category: "Delhi · Delhi Government",
    year: "2 consec. yrs",
  },
  {
    name: "NASSCOM Emerge Forum",
    issuer:
      "Founding-stage member — early-stage technology & education ecosystem (since 2011).",
    category: "Industry Forum",
  },
];
