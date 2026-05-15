import { RouteStub } from "@/components/ui/RouteStub";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "UPCAT — Personality-Based Career Assessment",
  description:
    "20-minute personality test mapping students (Class 9-12) to 300+ career options. Counselling by Ph.D.-IIT Kanpur psychologist with 30+ years of practice.",
  path: "/uddan/upcat",
});

export default function UPCATPage() {
  return (
    <RouteStub
      eyebrow="UDDAN · For Parents and Students"
      title="UPCAT — twenty minutes to three hundred careers."
      phase={2}
      description="What the assessment measures, how the session works, who runs it, and how to book one for your child."
    />
  );
}
