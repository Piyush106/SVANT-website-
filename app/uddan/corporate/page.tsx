import { RouteStub } from "@/components/ui/RouteStub";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "UCMP — UDDAN Corporate Mentorship Programme",
  description:
    "5-step behavioural training, business process re-engineering, and psychometrics for corporate and government clients. Repeat partner with IICM (Coal India), EIL, TCIL, BHEL.",
  path: "/uddan/corporate",
});

export default function UCMPPage() {
  return (
    <RouteStub
      eyebrow="UDDAN · For Corporate / PSU / Government"
      title="UCMP — Corporate Mentorship Programme."
      phase={2}
      description="For HR, L&D and CSR leaders. The five-step method that PSUs return to year after year."
    />
  );
}
