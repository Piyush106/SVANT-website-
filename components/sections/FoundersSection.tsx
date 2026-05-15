import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Aside, SectionHead } from "@/components/ui/Aside";
import { FounderProfile } from "@/components/ui/FounderProfile";
import { founders } from "@/data/founders";

export function FoundersSection() {
  return (
    <Section id="founders" rhythm="loose">
      <SectionHead>
        <div>
          <Eyebrow>The Founders</Eyebrow>
          <SectionTitle size="md" className="mt-3">
            Named for their parents. Built for the <em>next generation</em>.
          </SectionTitle>
        </div>
        <Aside>
          <em className="italic text-maroon">
            Surya Veena Adarsh Niketan Trust
          </em>{" "}
          is a living tribute by Rashmi &amp; Shalini Ranjan to Mr. Surya Nandan
          Sinha and Mrs. Veena Sinha — Rashmi&rsquo;s parents — propagating
          quality education, innovation, healthcare and women&rsquo;s
          empowerment.
        </Aside>
      </SectionHead>

      <div className="mt-4 grid gap-12 md:grid-cols-2 md:gap-20">
        {founders.map((f) => (
          <FounderProfile key={f.slug} founder={f} />
        ))}
      </div>
    </Section>
  );
}
