import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import {
  ClientsDirectory,
  totalPartnerCount,
} from "@/components/sections/ClientsDirectory";
import { CTABand } from "@/components/sections/CTABand";
import { partners } from "@/data/partners";

export const metadata: Metadata = pageMetadata({
  title: "Clients & Affiliations",
  description:
    "Every institution SVANT has trained or consulted with — 57 partners across PSUs, schools, colleges, corporates and civic bodies. Logos shown where we have them; remaining partners listed in prose.",
  path: "/clients",
});

const withLogos = partners.filter((p) => p.logoSrc).length;

export default function ClientsPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Affiliations & partnerships"
        title={
          <>
            Every institution we have walked <em>through the door</em> of.
          </>
        }
        subtitle="Documented partners by category. Logos shown where we have them — partners without logos appear in the prose list under each category."
        meta={[
          { label: "Total partners", value: `${totalPartnerCount()}+` },
          { label: "With logos", value: `${withLogos}` },
          { label: "Categories", value: "Government & PSU · Schools · Colleges · Corporate · Civic" },
        ]}
      />

      <ClientsDirectory />

      <CTABand
        eyebrow="Engage with SVANT"
        title={
          <>
            Add your institution to <em>this list</em>.
          </>
        }
        subtitle="Schools, colleges, PSUs, corporates, government bodies, NGOs — every partnership begins with a no-obligation consultation."
      />
    </main>
  );
}
