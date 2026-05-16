import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Aside, SectionHead } from "@/components/ui/Aside";
import { PersonaCard } from "@/components/ui/PersonaCard";
import { personaCardImages } from "@/data/photos";

/**
 * "Who are you?" — homepage persona navigator. Four photo-backed cards.
 */
export function PersonaNavigator() {
  return (
    <Section>
      <SectionHead>
        <div>
          <Eyebrow>Start where you stand</Eyebrow>
          <SectionTitle size="md" className="mt-3">
            Who are <em>you</em>?
          </SectionTitle>
        </div>
        <Aside>
          SVANT serves four primary audiences. Tell us who you are, and we will
          take you to exactly what you need.
        </Aside>
      </SectionHead>

      <div className="grid border-y border-ink/80 sm:grid-cols-2 lg:grid-cols-4">
        <PersonaCard
          kind="school"
          num="01 / 04"
          title="I run a school"
          description="Teacher training under NEP 2020, psychometric assessments, classroom management, career counselling. Over 21 schools have transformed with USBP."
          href="/uddan/schools"
          ctaLabel="Explore USBP"
          imageSrc={personaCardImages.school.src}
          imageAlt={personaCardImages.school.alt}
        />
        <PersonaCard
          kind="college"
          num="02 / 04"
          title="I run a college / TPO"
          description="UPCAT career assessment, incubation centres, MDPs, paid internships, placement support. Engagements with IIT Madras, DU and Poornima."
          href="/uddan/colleges"
          ctaLabel="Explore USDP"
          imageSrc={personaCardImages.college.src}
          imageAlt={personaCardImages.college.alt}
        />
        <PersonaCard
          kind="corporate"
          num="03 / 04"
          title="I lead HR / CSR / L&D"
          description="UCMP — 5-step behavioural training, BPR, psychometrics. Repeat partner with IICM (Coal India), EIL, TCIL, BHEL, India Post, Gallantt Ispat."
          href="/uddan/corporate"
          ctaLabel="Explore UCMP"
          imageSrc={personaCardImages.corporate.src}
          imageAlt={personaCardImages.corporate.alt}
        />
        <PersonaCard
          kind="parent"
          num="04 / 04"
          title="I'm a parent / student"
          description="20-minute UPCAT personality test maps your child to 300+ career options. Counselling by PhD-IIT Kanpur psychologist with 30 years of practice."
          href="/uddan/upcat"
          ctaLabel="Book UPCAT"
          imageSrc={personaCardImages.parent.src}
          imageAlt={personaCardImages.parent.alt}
        />
      </div>
    </Section>
  );
}
