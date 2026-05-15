import { RouteStub } from "@/components/ui/RouteStub";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "CSR Partnership",
  description:
    "Vetted CSR delivery partner since 2010 — measurable behavioural and educational outcomes across PSU, government and corporate engagements.",
  path: "/get-involved/csr",
});

export default function CSRPage() {
  return (
    <RouteStub
      eyebrow="Get Involved · CSR"
      title="CSR Partnership."
      phase={4}
      description="What we deliver, who we partner with, how engagements are structured, the contact path for procurement and L&D heads."
    />
  );
}
