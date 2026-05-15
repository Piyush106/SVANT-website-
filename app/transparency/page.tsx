import { RouteStub } from "@/components/ui/RouteStub";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Transparency · Governance & Compliance",
  description:
    "Registration credentials, governance structure, and any available compliance documents (80G / 12A pending confirmation from the trust).",
  path: "/transparency",
});

export default function TransparencyPage() {
  return (
    <RouteStub
      eyebrow="Trust · Governance"
      title="Transparency, governance & compliance."
      phase={5}
      description="Registration · trustees · 80G / 12A status (pending) · annual reports (pending) · auditor details (pending). The trust will share these to fill the gaps."
    />
  );
}
