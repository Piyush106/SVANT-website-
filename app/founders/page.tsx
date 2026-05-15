import { RouteStub } from "@/components/ui/RouteStub";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Founders",
  description:
    "Rashmi Ranjan — Trustee, Founder UDDAN, Asian Education Award recipient — and Shalini Ranjan, Head HR & CSR. Full bios, credentials, books, awards.",
  path: "/founders",
});

export default function FoundersPage() {
  return (
    <RouteStub
      eyebrow="The Founders"
      title="A trainer the system pays attention to. And the architect of partnerships."
      phase={3}
      description="Detailed bios · certifications · awards · published books · public engagements · speaking record."
    />
  );
}
