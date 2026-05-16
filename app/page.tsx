import { EditorialHero } from "@/components/sections/EditorialHero";
import { TrustMarquee } from "@/components/sections/TrustMarquee";
import { LogoWall } from "@/components/sections/LogoWall";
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
import { FieldNotesBand } from "@/components/sections/FieldNotesBand";
import { homepageImpactStats } from "@/data/impact";
import { timeline } from "@/data/timeline";
import { trusteesAtWorkPhotos } from "@/data/photos";

/**
 * SVANT India homepage — full editorial composition.
 * Hero → Trust marquee → LogoWall → Persona navigator → Three projects →
 * Trustees-at-work band → Impact (dark) → Founders → Timeline →
 * Clients → Case studies (dark maroon) → Awards → Insights → CTA.
 */
export default function HomePage() {
  return (
    <main id="main">
      <EditorialHero />
      <TrustMarquee />
      <LogoWall />
      <PersonaNavigator />
      <ProjectsStack />
      <FieldNotesBand
        photos={trusteesAtWorkPhotos}
        background="paper"
        eyebrow="The trust at work"
        title={
          <>
            Six photographs. <em>Six engagements</em>. The same method.
          </>
        }
        aside="The work shows up the same way whether it's a CBSE school in Gorakhpur, a Coal India training institute in Ranchi, or a Delhi University women's empowerment workshop."
      />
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
