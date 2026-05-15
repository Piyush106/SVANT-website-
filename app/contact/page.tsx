import { RouteStub } from "@/components/ui/RouteStub";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Reach SVANT India by phone, email, WhatsApp, or visit. Registered HO Vaishali Bihar · Delhi branch in Janakpuri · regional presence across 9 cities.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <RouteStub
      eyebrow="Contact · Multi-channel"
      title="Call · Email · Visit. Every conversation begins here."
      phase={1}
      description="Phone, email, WhatsApp, offices map, contact form (Resend-backed). All donation and CSR inquiries also route through this page."
    />
  );
}
