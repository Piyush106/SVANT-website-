import { RouteStub } from "@/components/ui/RouteStub";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "PEHCHAN — Environment & Dairy Management",
  description:
    "Organic farming, rainwater harvesting, herbal plantation, dairy through cattle rearing. Anchored in research on rice bran oil, bio-diesel from yeast, and bio-tech in agriculture.",
  path: "/pehchan",
});

export default function PehchanPage() {
  return (
    <RouteStub
      eyebrow="Project PEHCHAN"
      title="Environment, Dairy & Research."
      phase={2}
      description="Cow protection (Sri Radha Baba Gaw Sewa Sansthan) · organic farming · rainwater harvesting · Dr. R.B. Dubey's research portfolio."
    />
  );
}
