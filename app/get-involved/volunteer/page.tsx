import { RouteStub } from "@/components/ui/RouteStub";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Volunteer",
  description:
    "Volunteer with SVANT — workshop assistance, content support, field research, women's safety drives, organic farming and dairy fieldwork.",
  path: "/get-involved/volunteer",
});

export default function VolunteerPage() {
  return (
    <RouteStub
      eyebrow="Get Involved · Volunteer"
      title="Volunteer with SVANT."
      phase={4}
      description="What volunteer roles exist, time commitments, fields of work, and a simple application form."
    />
  );
}
