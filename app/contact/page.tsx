import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Aside, SectionHead } from "@/components/ui/Aside";
import { ContactForm } from "@/components/sections/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Reach SVANT India by phone, email, or the contact form. Registered HO in Vaishali, Bihar. Delhi branch in Janakpuri. Regional presence across 9 cities and 8 states.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Contact · Multi-channel"
        title={
          <>
            Call. Email. <em>Visit</em>. Every conversation begins here.
          </>
        }
        subtitle="Both founders read every message. Schools, colleges, PSUs, corporates, CSR teams, journalists, volunteers, and parents booking a UPCAT — all route through this page. There is no payment gateway; every CSR / donation conversation is direct."
        meta={[
          { label: "Response time", value: "Within 5 working days" },
          { label: "Trustees who read", value: "Rashmi Ranjan · Shalini Ranjan" },
          { label: "Primary phone", value: site.contact.phones[0] },
        ]}
      />

      <Section>
        <div className="grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-16">
          {/* Direct channels */}
          <aside className="space-y-10">
            <div>
              <Eyebrow>Direct channels</Eyebrow>
              <SectionTitle size="sm" className="mt-3">
                Phone, email, <em>or this form</em>.
              </SectionTitle>
              <p className="mt-4 font-body text-[15px] leading-relaxed text-ink-soft">
                If the form is not your style — or our email service is briefly
                unavailable — every direct channel below works.
              </p>
            </div>

            <dl className="space-y-6">
              <div className="border-t border-line pt-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-terracotta">
                  Phones
                </dt>
                <dd className="mt-2 space-y-1">
                  {site.contact.phones.map((p) => (
                    <a
                      key={p}
                      href={`tel:${p.replace(/\s/g, "")}`}
                      className="block font-display text-[20px] text-ink hover:text-terracotta"
                    >
                      {p}
                    </a>
                  ))}
                </dd>
              </div>

              <div className="border-t border-line pt-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-terracotta">
                  Emails
                </dt>
                <dd className="mt-2 space-y-1">
                  {site.contact.emails.map((e) => (
                    <a
                      key={e}
                      href={`mailto:${e}`}
                      className="block font-body text-[15px] text-ink hover:text-terracotta"
                    >
                      {e}
                    </a>
                  ))}
                </dd>
              </div>

              <div className="border-t border-line pt-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-terracotta">
                  Registered Head Office
                </dt>
                <dd className="mt-2 font-body text-[14px] leading-relaxed text-ink-soft">
                  {site.offices.registeredHO.address}
                  <span className="mt-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
                    Since {site.offices.registeredHO.since}
                  </span>
                </dd>
              </div>

              <div className="border-t border-line pt-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-terracotta">
                  Delhi Branch
                </dt>
                <dd className="mt-2 font-body text-[14px] leading-relaxed text-ink-soft">
                  {site.offices.delhi.address}
                </dd>
              </div>

              <div className="border-t border-line pt-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-terracotta">
                  Regional presence
                </dt>
                <dd className="mt-2 font-body text-[14px] leading-relaxed text-ink-soft">
                  {site.regions.join(" · ")}
                </dd>
              </div>
            </dl>
          </aside>

          {/* Form */}
          <div>
            <Eyebrow>Send a message</Eyebrow>
            <SectionTitle size="sm" className="mt-3">
              Tell us <em>who you are and what you have in mind</em>.
            </SectionTitle>
            <p className="mt-4 max-w-xl font-body text-[15px] leading-relaxed text-ink-soft">
              Both founders read submissions. We will reply within five working
              days; press and CSR are typically faster.
            </p>

            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </Section>

      {/* Office hours / availability */}
      <Section background="paper-warm">
        <SectionHead>
          <div>
            <Eyebrow>Availability</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              When the team is <em>most reachable</em>.
            </SectionTitle>
          </div>
          <Aside>
            SVANT runs as a working organisation, not a help desk — the
            response cadence below is realistic for a small founders-led team.
          </Aside>
        </SectionHead>

        <div className="mt-4 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              t: "School / college bookings",
              b: "Mon-Fri · same-week response. Workshop dates confirmed within 14 days.",
            },
            {
              t: "Corporate / PSU / CSR",
              b: "Mon-Fri · 1-3 day response. Scope conversations move quickly when budget and timeline are stated.",
            },
            {
              t: "Parent / UPCAT bookings",
              b: "Mon-Sat · 24-72 hour response. Assessment scheduling usually within a week.",
            },
            {
              t: "Press / media",
              b: "Mon-Fri · 24-48 hour response. For same-day, call the primary phone.",
            },
            {
              t: "Volunteer applications",
              b: "Mon-Fri · up to 7 days. Field-role responses take longer due to safety vetting.",
            },
            {
              t: "Careers / talent",
              b: "Senior roles: SVANT routes via iimjobs. Internships: 7-14 day response.",
            },
          ].map((b) => (
            <div key={b.t} className="bg-paper p-7">
              <h3 className="font-display text-[20px] font-normal text-ink">
                {b.t}
              </h3>
              <p className="mt-3 font-body text-[14px] leading-relaxed text-ink-soft">
                {b.b}
              </p>
            </div>
          ))}
        </div>
      </Section>
    </main>
  );
}
