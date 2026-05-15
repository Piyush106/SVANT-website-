import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { CaseCard } from "@/components/ui/CaseCard";
import { CTABand } from "@/components/sections/CTABand";
import { caseStudies } from "@/data/cases";

export const metadata: Metadata = pageMetadata({
  title: "Case Studies",
  description:
    "Six anchor case studies from documented SVANT engagements 2017-2025: IICM Coal India, Army Public School Gorakhpur, Bhaskaracharya College DU, Gallantt Ispat, India Post Payments Bank, LADO rural women.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <main id="main">
      <PageHero
        eyebrow="In the field"
        title={
          <>
            Six stories from the <em>workshop floor</em>.
          </>
        }
        subtitle="Documented outcomes from SVANT engagements between 2017 and 2025 — across PSU, school, college, industry, government and rural settings. Each case links to a full file."
        meta={[
          { label: "Cases documented", value: "6 anchor cases · 90+ workshops behind them" },
          { label: "Sectors", value: "PSU · School · College · Industry · Govt · Rural" },
          { label: "Earliest", value: "2017 — IICM Coal India" },
          { label: "Latest", value: "2025 — Gallantt Ispat" },
        ]}
      />

      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((c) => (
            <CaseCard key={c.slug} study={c} />
          ))}
        </div>
      </Section>

      <CTABand />
    </main>
  );
}
