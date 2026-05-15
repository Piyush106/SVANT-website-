import { RouteStub } from "@/components/ui/RouteStub";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Get Involved",
  description:
    "Three ways to support SVANT: as a CSR partner, as a volunteer, or as an individual contributor. Every conversation begins through our contact channels.",
  path: "/get-involved",
});

export default function GetInvolvedPage() {
  return (
    <RouteStub
      eyebrow="Engage with SVANT"
      title="Three ways to walk with us."
      phase={4}
      description="CSR partnership · volunteer applications · individual contributions. All conversations route through the contact page — no payment gateway."
    />
  );
}
