import { RouteStub } from "@/components/ui/RouteStub";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "USDP — UDDAN Skill Development Programme",
  description:
    "5-step turnkey programme for colleges and universities: UPCAT career assessment, incubation, placements, paid internships. Engagements with IIT Madras, BCAS (DU), Poornima.",
  path: "/uddan/colleges",
});

export default function USDPPage() {
  return (
    <RouteStub
      eyebrow="UDDAN · For Colleges"
      title="USDP — UDDAN Skill Development Programme."
      phase={2}
      description="For TPOs, deans and principals running placement and student development."
    />
  );
}
