import { RouteStub } from "@/components/ui/RouteStub";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "LADO — Rural Women Self-Employment Initiative",
  description:
    "Under Project UTTHAN. Self-help group formation, micro-entrepreneurship training, and the Gurjar Society Community Marriage Programme (36 couples, Rajasthan, 2018).",
  path: "/utthan/lado",
});

export default function LadoPage() {
  return (
    <RouteStub
      eyebrow="UTTHAN · लाडो (LADO)"
      title="Rural women, real livelihoods."
      phase={2}
      description="Why we call it LADO · how SHGs are formed · the Gurjar Society 2018 case · how to seed a chapter in your district."
    />
  );
}
