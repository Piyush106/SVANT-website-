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
import { FieldNotesBand } from "@/components/sections/FieldNotesBand";
import { homepageImpactStats } from "@/data/impact";
import { timeline } from "@/data/timeline";
import { homepageWorkshopStrip } from "@/data/photos";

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
      <FieldNotesBand
        photos={homepageWorkshopStrip}
        title={
          <>
            What 22,000+ <em>actually looks like</em>.
          </>
        }
        aside="Real sessions, real photographs — from school classrooms, college halls, PSU training rooms, and rural community centres across UP-East, Bihar, Jharkhand, Delhi and Rajasthan."
      />
      <ClientsDirectory />
      <CaseStudiesBand />
      <AwardsBand />
      <InsightsBand />
      <CTABand />
    </main>
  );
}
