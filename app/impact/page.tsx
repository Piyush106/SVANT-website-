import { RouteStub } from "@/components/ui/RouteStub";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Impact · Numbers & Outcomes",
  description:
    "22,000+ participants trained. 90+ documented workshops. 15 years. 8 states. Every number sourced and dated.",
  path: "/impact",
});

export default function ImpactPage() {
  return (
    <RouteStub
      eyebrow="By the numbers"
      title="Fifteen years. One million conversations. Counting."
      phase={3}
      description="Cumulative metrics with source tooltips, programme-by-programme breakdown, geographic spread map, growth trajectory."
    />
  );
}
