import { RouteStub } from "@/components/ui/RouteStub";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "UDDAN — Change Management For All",
  description:
    "India's first customised Change Management programme — for schools, colleges, corporates, government and civic society. Launched December 2016 from Gorakhpur.",
  path: "/uddan",
});

export default function UddanPage() {
  return (
    <RouteStub
      eyebrow="Project UDDAN"
      title="Change Management For All."
      phase={2}
      description="Flagship programme landing — overview, the five-step turnkey method, sub-programmes (USBP · USDP · UCMP · UPCAT), partner roster, outcomes."
    />
  );
}
