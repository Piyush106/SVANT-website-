import { RouteStub } from "@/components/ui/RouteStub";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Careers & Internships",
  description:
    "Senior management roles, paid internships, and a growing talent-acquisition practice working with WealthTech and OTT/audio platforms.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <RouteStub
      eyebrow="Careers · Internships · Talent"
      title="Work that compounds."
      phase={4}
      description="Open roles, paid internship tracks, application channels. Plus the executive-search practice (iimjobs partner since 2024)."
    />
  );
}
