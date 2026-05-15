import { RouteStub } from "@/components/ui/RouteStub";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "USBP — UDDAN School Booster Package",
  description:
    "5-step turnkey programme for schools: teacher training under NEP 2020, psychometric assessments, classroom management, student career counselling.",
  path: "/uddan/schools",
});

export default function USBPPage() {
  return (
    <RouteStub
      eyebrow="UDDAN · For Schools"
      title="USBP — UDDAN School Booster Package."
      phase={2}
      description="What 21+ schools — from DPS Bokaro to Army Public School Gorakhpur — get from a five-step engagement."
    />
  );
}
