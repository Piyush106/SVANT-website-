import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Aside, SectionHead } from "@/components/ui/Aside";
import { Prose } from "@/components/ui/Prose";
import { TimelineSection } from "@/components/sections/TimelineSection";
import { FoundersSection } from "@/components/sections/FoundersSection";
import { CTABand } from "@/components/sections/CTABand";
import { FieldNotesBand } from "@/components/sections/FieldNotesBand";
import { HeroBanner } from "@/components/ui/HeroBanner";
import { PhotoStrip } from "@/components/ui/PhotoStrip";
import { timeline } from "@/data/timeline";
import {
  aboutContemporaryStrip,
  aboutJourneyStrip,
  pageHeroImages,
} from "@/data/photos";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About the Trust",
  description:
    "Surya Veena Adarsh Niketan Trust — a 15-year-old non-profit registered under the Government of Jharkhand. Named for the founders' parents. Operating across 8 states.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="About · The Trust"
        title={
          <>
            Named for their parents.
            <br />
            Built for the <em>next generation</em>.
          </>
        }
        subtitle={
          <>
            <em className="italic text-maroon">
              Surya Veena Adarsh Niketan Trust
            </em>{" "}
            is a living tribute by Rashmi &amp; Shalini Ranjan to Mr. Surya
            Nandan Sinha and Mrs. Veena Sinha — Rashmi&rsquo;s parents — built
            to propagate the value of quality education, innovation, healthcare,
            women&rsquo;s empowerment, and environmental upgradation.
          </>
        }
        meta={[
          { label: "Established", value: site.founded },
          { label: "Registration", value: "Govt. of Jharkhand" },
          { label: "Years active", value: String(site.yearsActive) },
          {
            label: "States",
            value: `${site.statesCovered} (UP, JH, BR, RJ, DL, TS, TN, OD)`,
          },
        ]}
      />

      {/* Hero photograph */}
      <Section background="paper" rhythm="tight">
        <HeroBanner
          src={pageHeroImages.about}
          alt="SVANT India · fifteen years of editorial trust"
          aspect="21/9"
          caption="The SVANT trust · across UP-East, Bihar, Jharkhand, Rajasthan, Delhi-NCR and South India"
          meta="Estd. 2010 · 8 states · 22,000+ trained"
          priority
        />
      </Section>

      {/* Founding intent */}
      <Section background="paper-warm">
        <SectionHead>
          <div>
            <Eyebrow>The founding intent</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              A working tribute, not a memorial plaque.
            </SectionTitle>
          </div>
          <Aside>
            From the founding statement that has guided every project since
            August 2010.
          </Aside>
        </SectionHead>

        <div className="grid gap-12 md:grid-cols-[1.2fr_1fr]">
          <Prose lead>
            <p>
              The Trust was conceived as a tribute that worked — not a name on a
              plaque, but a programme that compounds. The founders chose to honour
              their parents&rsquo; lives by sustaining the values their parents
              held: that education is a right; that women&rsquo;s lives matter
              materially; that environment and dairy are interlinked; and that
              innovation in a small Indian district can reshape lives 1,000 km
              away.
            </p>
            <p>
              Fifteen years on, the Trust runs three core projects — UDDAN
              (Change Management for All), UTTHAN (Women Empowerment &amp;
              Health), and PEHCHAN (Environment &amp; Dairy) — alongside a small
              senior-talent placement arm that recycles capability back into the
              non-profit&rsquo;s work.
            </p>
          </Prose>

          <figure className="border border-line bg-paper p-8">
            <blockquote className="font-display text-xl italic leading-snug text-ink-soft">
              &ldquo;{site.hindiTagline}&rdquo;
            </blockquote>
            <p className="mt-3 font-body text-sm italic text-mute">
              {site.hindiTaglineEnglish}
            </p>
            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
              The RBTC slogan — adopted by the Trust as its working principle.
            </p>
          </figure>
        </div>
      </Section>

      {/* Authorised domains */}
      <Section>
        <SectionHead>
          <div>
            <Eyebrow>Authorised domains</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Six domains of work. <em>One method.</em>
            </SectionTitle>
          </div>
          <Aside>
            The Trust&rsquo;s registration authorises operations in these
            domains across India.
          </Aside>
        </SectionHead>

        <div className="mt-4 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {site.domains.map((d, i) => (
            <div
              key={d}
              className="flex h-full flex-col bg-paper p-8 transition-colors duration-300 ease-editorial hover:bg-paper-warm"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
                Domain {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-display text-2xl font-normal text-ink">
                {d}
              </h3>
            </div>
          ))}
        </div>
      </Section>

      <TimelineSection entries={timeline} />

      {/* Legacy journey photos */}
      <Section background="paper">
        <div className="grid gap-10 md:grid-cols-[1fr_1.5fr] md:gap-16">
          <div>
            <p className="font-mono text-eyebrow uppercase text-maroon">
              <span className="mr-3 inline-block h-px w-8 align-middle bg-maroon" />
              Pre-UDDAN journey · 2010-2015
            </p>
            <h2 className="mt-3 max-w-xl font-display text-display-md font-light leading-[1.05] tracking-tight text-ink [&_em]:font-normal [&_em]:italic [&_em]:text-maroon">
              Five years of <em>quiet groundwork</em> before UDDAN launched.
            </h2>
            <p className="mt-5 max-w-md font-body text-base leading-relaxed text-ink-soft">
              Before December 2016, the Trust ran campus audits (SVANT Campus
              360 Degree, launched Christmas Day 2012), met humanitarian-day
              panels (TOI, August 2013), and built the field network that
              UDDAN would later scale through.
            </p>
          </div>
          <PhotoStrip photos={aboutJourneyStrip} cols={4} aspect="3/4" />
        </div>
      </Section>

      <FoundersSection />

      {/* Offices */}
      <Section background="paper-warm">
        <SectionHead>
          <div>
            <Eyebrow>Offices</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Three offices. <em>Nine cities</em>. Eight states.
            </SectionTitle>
          </div>
          <Aside>
            The Trust&rsquo;s registered head office moved from Bokaro to
            Vaishali in December 2016 to be closer to its UP-East field
            operations.
          </Aside>
        </SectionHead>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            site.offices.registeredHO,
            site.offices.delhi,
            site.offices.originalHO,
          ].map((office) => (
            <article
              key={office.label}
              className="flex h-full flex-col border border-line bg-paper p-8"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-terracotta">
                {office.label}
              </p>
              <p className="mt-5 font-body text-[15px] leading-relaxed text-ink">
                {office.address}
              </p>
              {"since" in office && office.since && (
                <p className="mt-auto pt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
                  Since {office.since}
                </p>
              )}
            </article>
          ))}
        </div>

        <div className="mt-12 border-t border-line pt-8">
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-mute">
            Regional presence
          </p>
          <p className="max-w-3xl font-body text-[15px] leading-relaxed text-ink/80">
            {site.regions.map((r, i) => (
              <span key={r}>
                <span className="text-ink">{r}</span>
                {i < site.regions.length - 1 && (
                  <span aria-hidden="true" className="mx-2 text-mute">
                    ·
                  </span>
                )}
              </span>
            ))}
          </p>
        </div>
      </Section>

      {/* Legal credentials */}
      <Section>
        <SectionHead>
          <div>
            <Eyebrow>Legal &amp; institutional credentials</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Why the system <em>takes our calls</em>.
            </SectionTitle>
          </div>
          <Aside>
            The Trust&rsquo;s credentials are not symbolic — they explain why
            CBSE, the World Bank, Coal India, and Delhi Government work with
            SVANT.
          </Aside>
        </SectionHead>

        <Container padded={false}>
          <ul className="grid gap-3 md:grid-cols-2">
            {[
              {
                title: "Registered under the Government of Jharkhand",
                body: "The Trust&rsquo;s legal form. Original registered office: Bokaro Steel City.",
              },
              {
                title: "NIF · DST Certified Consultant (founder)",
                body: "National Innovation Foundation, Department of Science &amp; Technology, Government of India.",
              },
              {
                title: "CBSE Head Office, Delhi — coordination",
                body: "On the Psychometric Test for Critical Thinking — rolled out to students, teachers and parents.",
              },
              {
                title: "UP &amp; Delhi Government — recommendation",
                body: "For UDDAN&rsquo;s deployment across schools and colleges in both states.",
              },
              {
                title: "World Bank Group — Public Procurement (founder)",
                body: "Certificate of Accomplishment in Public Procurement (73.33%).",
              },
              {
                title: "Asian Education Award (founder)",
                body: "Innovative Teacher of the Year — recognising UDDAN&rsquo;s outcomes.",
              },
            ].map((item) => (
              <li
                key={item.title}
                className="border border-line bg-paper p-6"
              >
                <h3 className="font-display text-[20px] font-normal leading-snug text-ink">
                  {item.title}
                </h3>
                <p
                  className="mt-2 font-body text-[14px] leading-relaxed text-ink-soft"
                  dangerouslySetInnerHTML={{ __html: item.body }}
                />
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <FieldNotesBand
        photos={aboutContemporaryStrip}
        background="paper-warm"
        eyebrow="The trust at work"
        title={
          <>
            Sessions from <em>2017 onward</em>.
          </>
        }
        aside="Contemporary photographs from UDDAN delivery — schools, colleges, PSUs, government departments and community settings."
      />

      <CTABand
        eyebrow="Want to work with us?"
        title={
          <>
            Tell us what your <em>institution</em> needs.
          </>
        }
        subtitle="Schools, colleges, plants, policy bodies, NGOs. Every engagement begins with a no-obligation consultation."
      />
    </main>
  );
}
