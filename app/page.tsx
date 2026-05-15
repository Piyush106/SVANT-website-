import { EditorialHero } from "@/components/sections/EditorialHero";
import { TrustMarquee } from "@/components/sections/TrustMarquee";
import { PersonaNavigator } from "@/components/sections/PersonaNavigator";
import { ProjectsStack } from "@/components/sections/ProjectsStack";
import { ImpactBand } from "@/components/sections/ImpactBand";
import { FoundersSection } from "@/components/sections/FoundersSection";
import { TimelineSection } from "@/components/sections/TimelineSection";
import { ClientsDirectory } from "@/components/sections/ClientsDirectory";
import { CaseStudiesBand } from "@/components/sections/CaseStudiesBand";
import { AwardsBand } from "@/components/sections/AwardsBand";
import { InsightsBand } from "@/components/sections/InsightsBand";
import { CTABand } from "@/components/sections/CTABand";
import { homepageImpactStats } from "@/data/impact";
import { timeline } from "@/data/timeline";

/**
 * SVANT India homepage — full editorial composition.
 * Sections in order: Hero → Trust marquee → Persona navigator →
 * Three projects → Impact (dark) → Founders → Timeline → Clients →
 * Case studies (dark maroon) → Awards → Insights → CTA.
 */
export default function HomePage() {
  return (
    <main id="main">
      <EditorialHero />
      <TrustMarquee />
      <PersonaNavigator />
      <ProjectsStack />
      <ImpactBand stats={homepageImpactStats} />
      <FoundersSection />
      <TimelineSection entries={timeline} />
      <ClientsDirectory />
      <CaseStudiesBand />
      <AwardsBand />
      <InsightsBand />
      <CTABand />
    </main>
  );
}
