import { RouteStub } from "@/components/ui/RouteStub";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms of Use",
  description: "Terms governing the use of the SVANT India website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <RouteStub
      eyebrow="Legal · Terms"
      title="Terms of Use."
      phase={5}
      description="Standard terms. Drafted for a non-profit; no commercial transactions on this site."
    />
  );
}
