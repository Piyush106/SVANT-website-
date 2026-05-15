import { RouteStub } from "@/components/ui/RouteStub";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Case Studies",
  description:
    "Documented outcomes from SVANT engagements between 2017 and 2025 — across IICM Coal India, Army Public School Gorakhpur, India Post Payments Bank, BCAS Delhi University, Gallantt Ispat, and the LADO rural initiative.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <RouteStub
      eyebrow="In the field"
      title="Six stories from the workshop floor."
      phase={3}
      description="Long-form case files: scope, method, outcome, on-ground photographs, partner quote."
    />
  );
}
