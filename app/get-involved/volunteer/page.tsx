import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Aside, SectionHead } from "@/components/ui/Aside";
import { Prose } from "@/components/ui/Prose";
import { Button } from "@/components/ui/Button";
import { CTABand } from "@/components/sections/CTABand";

export const metadata: Metadata = pageMetadata({
  title: "Volunteer with SVANT",
  description:
    "Workshop assistance, content writing, field research, women's safety drives, organic-farming and dairy fieldwork. Open across UP-East, Bihar, Rajasthan, Delhi-NCR and other SVANT regions.",
  path: "/get-involved/volunteer",
});

const roles = [
  {
    title: "Workshop Assistance",
    body: "Help run UDDAN workshops at schools, colleges and plants. Logistics, attendance, materials, on-the-day coordination. Strong fit for college students, recent grads, and early-career professionals.",
    fit: "Days · Cohorts · On-site",
  },
  {
    title: "Content & Research",
    body: "Editorial assistance with the SVANT insights archive, blog migration, research-paper formatting. Strong fit for journalism / research / publishing backgrounds.",
    fit: "Remote · Async · Hours per week",
  },
  {
    title: "Field Research (UTTHAN/PEHCHAN)",
    body: "On-ground fieldwork — SHG interviews, rural data collection, community-marriage programme support, organic-farming and dairy fieldwork. Strong fit for social-science researchers.",
    fit: "Field · Travel · Multi-week",
  },
  {
    title: "Women's Safety Drives",
    body: "Self-defence sessions, women's safety awareness, post-event follow-up advocacy. Specific training provided; safety vetting required.",
    fit: "Drives · Multi-day · UP-East / Rajasthan",
  },
  {
    title: "Photography & Videography",
    body: "Documentation of workshops, case studies, founders' interviews. Adds to the SVANT documentary archive on the UDDAN YouTube channel.",
    fit: "Events · Cohorts · Travel optional",
  },
  {
    title: "Pro-bono Professional Services",
    body: "Legal, design, accounting, technology — discussed individually. The SVANT team will explain where each professional skill fits best.",
    fit: "Project-based · Remote-friendly",
  },
];

export default function VolunteerPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Get Involved · Volunteer"
        title={
          <>
            Six paths into the <em>work</em>.
          </>
        }
        subtitle="SVANT runs across eight states and three projects. Volunteers route into the specific work that matches their availability and skill set. There is no centralised volunteer programme — every application is read by the SVANT team and routed individually."
        meta={[
          { label: "Open regions", value: "UP, JH, BR, RJ, DL, TS, TN, OD" },
          { label: "Engagement formats", value: "On-site · remote · field · async" },
          { label: "Paid internships", value: "See /careers" },
        ]}
      />

      <Section>
        <SectionHead>
          <div>
            <Eyebrow>Volunteer paths</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Pick the path that <em>fits your life</em>.
            </SectionTitle>
          </div>
          <Aside>
            Some volunteers commit one weekend a year. Others come back every
            quarter. Both are valuable — pick the format you can sustain.
          </Aside>
        </SectionHead>

        <div className="mt-4 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {roles.map((r) => (
            <div key={r.title} className="bg-paper p-7">
              <h3 className="font-display text-[20px] font-normal text-ink">
                {r.title}
              </h3>
              <p className="mt-3 font-body text-[14px] leading-relaxed text-ink-soft">
                {r.body}
              </p>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
                {r.fit}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* How to apply */}
      <Section background="paper-warm">
        <div className="grid gap-12 md:grid-cols-[1fr_1.5fr] md:items-center md:gap-20">
          <div>
            <Eyebrow>How to apply</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Three lines, <em>not a form</em>.
            </SectionTitle>
          </div>
          <div className="border border-line bg-paper p-8">
            <Prose>
              <p>
                We don&rsquo;t run a volunteer-application portal. Email the
                SVANT team with three things:
              </p>
              <ul>
                <li>Your name, city, and the role you&rsquo;re drawn to.</li>
                <li>
                  How many hours per week / events per year you can realistically
                  commit.
                </li>
                <li>
                  One paragraph on why this work matters to you — we use this to
                  route you to the right project lead.
                </li>
              </ul>
              <p>
                We reply to every email within 7 days; field roles may take
                longer because of the safety vetting.
              </p>
            </Prose>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/contact" withArrow>
                Reach the team
              </Button>
              <Button
                href="mailto:rashmiranjan@svantindia.org.in"
                variant="ghost"
              >
                Email rashmiranjan@svantindia.org.in
              </Button>
            </div>
          </div>
        </div>
      </Section>

      <CTABand
        eyebrow="Already volunteering?"
        title={
          <>
            Bring a <em>friend</em>.
          </>
        }
        subtitle="Most of SVANT's strongest volunteers came through someone else. If you're already inside the work, send this page to the next person who should be."
      />
    </main>
  );
}
