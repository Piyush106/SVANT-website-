import { RouteStub } from "@/components/ui/RouteStub";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "UTTHAN — Women Empowerment & Health",
  description:
    "Awareness workshops, healthcare camps, self-help groups, cancer support and women's safety self-defence. Includes the LADO rural self-employment initiative.",
  path: "/utthan",
});

export default function UtthanPage() {
  return (
    <RouteStub
      eyebrow="Project UTTHAN"
      title="Women Empowerment & Health Management."
      phase={2}
      description="Awareness camps · cancer support · self-defence · ayurvedic awareness · psychological counselling · LADO."
    />
  );
}
