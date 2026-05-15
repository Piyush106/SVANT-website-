import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Prose } from "@/components/ui/Prose";
import { CTABand } from "@/components/sections/CTABand";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Use",
  description:
    "Terms governing the use of the SVANT India website. Written plainly. No commercial transactions on this site.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="Legal · Terms of Use"
        title={
          <>
            Terms of <em>use</em>.
          </>
        }
        subtitle="The plain-English rules of engagement for this website. SVANT India is a non-profit; this site does not sell anything and does not process payments."
        meta={[
          { label: "Last updated", value: "May 2026" },
          { label: "Operator", value: site.shortName },
        ]}
      />

      <Section>
        <div className="mx-auto max-w-2xl">
          <Prose>
            <h3>About this site</h3>
            <p>
              This website is operated by Surya Veena Adarsh Niketan Trust
              (SVANT India), a non-profit registered under the Government of
              Jharkhand. It exists to communicate the Trust&rsquo;s programmes,
              clients, impact, and engagement channels.
            </p>

            <h3>Content accuracy</h3>
            <p>
              We make every effort to ensure the information on this site is
              accurate and verified — every impact statistic carries a{" "}
              <code className="rounded bg-paper-warm px-1 py-0.5 font-mono text-sm">
                data-source
              </code>{" "}
              attribute, and the source register is published on the{" "}
              <a href="/impact">impact page</a>. Where information is
              third-party (partner logos, named individuals), we reference
              public sources. Errors do occur; please report them via the
              contact page.
            </p>

            <h3>Intellectual property</h3>
            <p>
              The text, photography, and graphic design of this site are the
              property of SVANT India unless otherwise credited. Partner logos
              remain the property of their respective owners and are displayed
              under the implicit permission of the institutions that engaged
              SVANT for paid services. Any institution whose logo or name
              appears here and wishes to be removed can email us; we will
              update within 14 days.
            </p>

            <h3>No commercial transactions</h3>
            <p>
              This website does not process any commercial transactions. There
              is no payment gateway. All conversations about donations, CSR
              partnerships, workshop bookings, and engagements are
              conversation-led and begin through the contact page or the
              direct channels listed there.
            </p>

            <h3>External links</h3>
            <p>
              We link to external resources — Amazon for the founder&rsquo;s
              books, LinkedIn for founder profiles, the legacy blog at
              svantindia.blogspot.com, and partner sites where relevant. We are
              not responsible for the content of those external sites.
            </p>

            <h3>Acceptable use</h3>
            <p>
              You may use this site to learn about SVANT, contact us, apply for
              roles, or share content with proper attribution. You may not
              scrape, copy, or republish substantial portions of this site for
              commercial purposes without written permission.
            </p>

            <h3>Liability</h3>
            <p>
              SVANT provides the information on this site in good faith. To the
              extent permitted by Indian law, the Trust does not accept
              liability for any indirect or consequential loss arising from
              your use of this website.
            </p>

            <h3>Governing law</h3>
            <p>
              These terms are governed by the laws of India. Any disputes will
              be subject to the jurisdiction of the courts of Bihar (the
              location of the Trust&rsquo;s registered head office).
            </p>
          </Prose>
        </div>
      </Section>

      <CTABand />
    </main>
  );
}
