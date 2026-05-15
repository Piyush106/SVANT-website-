import { RouteStub } from "@/components/ui/RouteStub";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Insights & Research",
  description:
    "Selected essays, research notes and case reflections — migrated from svantindia.blogspot.com (2011-2020 archive) plus new long-form writing.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <RouteStub
      eyebrow="Insights & research"
      title="Long-form writing from the SVANT desk."
      phase={4}
      description="MDX-backed blog · category-tagged · author bylines · sourced from the migrated blogspot archive."
    />
  );
}
