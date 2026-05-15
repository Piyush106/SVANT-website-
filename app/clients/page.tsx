import { RouteStub } from "@/components/ui/RouteStub";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Clients & Affiliations",
  description:
    "Every institution SVANT has trained or consulted with — 57 partners across PSUs, schools, colleges, corporates and civic bodies. Searchable, filterable.",
  path: "/clients",
});

export default function ClientsPage() {
  return (
    <RouteStub
      eyebrow="Affiliations & partnerships"
      title="Every institution we have walked through the door of."
      phase={3}
      description="Logo wall for the 31 partners we have logos for, plus an 'Also engaged with…' prose list naming the remaining 22+."
    />
  );
}
