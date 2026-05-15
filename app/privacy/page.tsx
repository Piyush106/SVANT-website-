import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Prose } from "@/components/ui/Prose";
import { CTABand } from "@/components/sections/CTABand";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How SVANT India collects, stores and uses information. Minimal data collected; privacy-friendly analytics; we serve students and community members and treat that seriously.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Legal · Privacy"
        title={
          <>
            Privacy <em>policy</em>.
          </>
        }
        subtitle="A working summary of how SVANT India handles information shared with us. Written in plain English; the trust treats privacy as a matter of trust, not a checkbox."
        meta={[
          { label: "Last updated", value: "May 2026" },
          { label: "Contact for queries", value: site.contact.emails[0] },
        ]}
      />

      <Section>
        <div className="mx-auto max-w-2xl">
          <Prose>
            <h3>What we collect</h3>
            <p>
              The only information we collect directly through this website is
              what you tell us via the contact form: your name, email, optional
              phone, optional organisation, the intent of your inquiry, and the
              message itself. The form sends this information to both founder
              email addresses; we do not store it in a database.
            </p>
            <p>
              We use privacy-friendly server-side analytics to understand which
              pages are read. We do not use third-party trackers, cookies for
              advertising, fingerprinting, or any cross-site identifier.
            </p>

            <h3>What we do with it</h3>
            <p>
              We use your contact form submission to reply to you. We may file
              it with the appropriate project lead (UDDAN / UTTHAN / PEHCHAN)
              if your inquiry is programme-specific. We do not share, sell or
              rent your information.
            </p>
            <p>
              If you book a UPCAT for a child under 18, we will hold the
              child&rsquo;s name and assessment result confidentially. We will
              not display the child&rsquo;s name or photograph on this website
              without separate written consent from a parent or guardian.
            </p>

            <h3>Storage and retention</h3>
            <p>
              Contact form submissions are stored in our trustee email
              accounts; we retain them as long as the conversation continues
              and for as long as we are operationally obliged to (typically up
              to 7 years for audit and grant-compliance purposes).
            </p>
            <p>
              UPCAT assessment data is stored confidentially with our
              psychometric counsellor for the duration of the engagement and is
              not retained beyond.
            </p>

            <h3>Your rights</h3>
            <p>
              You can ask us at any time to: confirm what information we hold
              about you; correct any inaccuracy; or delete your information. We
              will action requests within 30 days. Email{" "}
              <a href={`mailto:${site.contact.emails[0]}`}>
                {site.contact.emails[0]}
              </a>{" "}
              with the subject line &ldquo;Privacy request&rdquo;.
            </p>

            <h3>Children and minors</h3>
            <p>
              SVANT works extensively with school students. We follow Indian
              child-protection norms and do not display student names with
              photographs, contact data with photographs, or any other
              identifying combination without separate written consent.
            </p>

            <h3>Changes to this policy</h3>
            <p>
              When we update this policy, we will update the &ldquo;Last
              updated&rdquo; date at the top of the page. Material changes will
              be communicated via the main contact channel to active
              correspondents.
            </p>
          </Prose>
        </div>
      </Section>

      <CTABand
        eyebrow="Privacy questions"
        title={
          <>
            Email us. <em>We will reply</em>.
          </>
        }
        subtitle="Privacy and data-handling questions go to the same channel as everything else — through the contact page or directly to the founders."
      />
    </main>
  );
}
