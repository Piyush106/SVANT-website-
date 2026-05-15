import { RouteStub } from "@/components/ui/RouteStub";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How SVANT India collects, stores and uses information. Compliant with applicable Indian privacy law; minimal data collected; analytics are privacy-friendly.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <RouteStub
      eyebrow="Legal · Privacy"
      title="Privacy Policy."
      phase={5}
      description="Data collection, storage, retention, and rights. Drafted to match SVANT's role as a children-and-youth-serving organisation."
    />
  );
}
