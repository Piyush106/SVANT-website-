import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Aside, SectionHead } from "@/components/ui/Aside";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projectCardImages } from "@/data/photos";

export function ProjectsStack() {
  return (
    <Section background="paper-warm">
      <SectionHead>
        <div>
          <Eyebrow>Three projects · One mission</Eyebrow>
          <SectionTitle size="md" className="mt-3">
            Three living <em>initiatives</em> built on a single Indian
            conviction.
          </SectionTitle>
        </div>
        <Aside>
          SVANT runs three distinct projects — each launched in answer to a
          specific national gap. Together they address education, women, health,
          environment, and dairy.
        </Aside>
      </SectionHead>

      <div className="grid gap-6 md:grid-cols-3">
        <ProjectCard
          kind="uddan"
          num="Project 01"
          mark="UDDAN"
          tagline="Change Management For All"
          description="India's first customised Change Management programme — for schools, colleges, corporates, government and civic society. Audited and refined over nine years since 2016."
          bullets={[
            "USBP — School Booster Package",
            "USDP — Skill Development for Colleges",
            "UCMP — Corporate Mentorship",
            "UPCAT — Personality Career Test",
          ]}
          href="/uddan"
          cta="Enter UDDAN"
          imageSrc={projectCardImages.uddan.src}
          imageAlt={projectCardImages.uddan.alt}
        />
        <ProjectCard
          kind="utthan"
          num="Project 02"
          mark="UTTHAN"
          tagline="Women Empowerment & Health"
          description="Awareness workshops, healthcare camps, self-help groups, cancer support and women's safety self-defence. Includes the LADO rural self-employment initiative."
          bullets={[
            "LADO — Rural Women Self-Employment",
            "Cancer Awareness & Treatment Support",
            "Self-Defence & Women Safety Campaigns",
            "Psychological & Ayurvedic care",
          ]}
          href="/utthan"
          cta="Enter UTTHAN"
          imageSrc={projectCardImages.utthan.src}
          imageAlt={projectCardImages.utthan.alt}
        />
        <ProjectCard
          kind="pehchan"
          num="Project 03"
          mark="PEHCHAN"
          tagline="Environment & Dairy"
          description="Organic farming, rainwater harvesting, herbal plantation, and dairy through cattle rearing. Anchored in research on rice bran oil, bio-diesel from yeast, and bio-tech in agriculture."
          bullets={[
            "Cow Protection · Sri Radha Baba Gaw Sewa Sansthan",
            "Bio-Diesel from Oleaginous Yeast (R&D)",
            "Rice Bran Oil for Cancer Prevention",
            "Organic Farming & Rain-Water Harvesting",
          ]}
          href="/pehchan"
          cta="Enter PEHCHAN"
          imageSrc={projectCardImages.pehchan.src}
          imageAlt={projectCardImages.pehchan.alt}
        />
      </div>
    </Section>
  );
}
