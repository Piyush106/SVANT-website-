import { RouteStub } from "@/components/ui/RouteStub";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Press, Awards & Recognition",
  description:
    "Asian Education Award · Rotary Youth Leadership Award · NIF-DST GOI certification · World Bank Group Public Procurement certification · CBSE Critical Thinking coordination · TOI World Humanitarian Day 2013.",
  path: "/press",
});

export default function PressPage() {
  return (
    <RouteStub
      eyebrow="Recognition & credentials"
      title="What the system has said about us."
      phase={3}
      description="Awards · government recommendations · CBSE coordination · World Bank certification · NASSCOM forum · news clippings from the SVANT archive."
    />
  );
}
