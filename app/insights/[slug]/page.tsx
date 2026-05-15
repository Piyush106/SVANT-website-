import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SectionHead } from "@/components/ui/Aside";
import { Prose } from "@/components/ui/Prose";
import { InsightCard } from "@/components/ui/InsightCard";
import { CTABand } from "@/components/sections/CTABand";
import { insights, insightBySlug } from "@/data/insights";
import { loadInsightFile } from "@/lib/mdx";

export const dynamicParams = false;

export async function generateStaticParams() {
  return insights.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const insight = insightBySlug(params.slug);
  if (!insight)
    return pageMetadata({
      title: "Insight",
      description: "SVANT insight",
      path: "/insights",
    });

  return pageMetadata({
    title: insight.title,
    description: insight.excerpt,
    path: `/insights/${insight.slug}`,
  });
}

export default async function InsightPage({
  params,
}: {
  params: { slug: string };
}) {
  const insight = insightBySlug(params.slug);
  if (!insight) notFound();

  const loaded = await loadInsightFile(params.slug);
  const related = insights.filter((i) => i.slug !== insight.slug).slice(0, 3);

  return (
    <main id="main">
      <PageHero
        eyebrow={
          insight.featured
            ? `Featured · ${insight.category}`
            : insight.category
        }
        accent="maroon"
        title={<>{insight.title}</>}
        subtitle={insight.excerpt}
        meta={[
          { label: "Author", value: insight.author ?? "SVANT desk" },
          { label: "Published", value: insight.date },
          { label: "Programme", value: insight.bucket ?? "UDDAN" },
        ]}
      />

      {/* Body */}
      <Section>
        <div className="mx-auto max-w-2xl">
          {loaded ? (
            <Prose lead>
              <MDXRemote source={loaded.body} />
            </Prose>
          ) : (
            <>
              <Prose lead>
                <p>{insight.excerpt}</p>
                <p>
                  The full text of this piece sits in the SVANT blogspot
                  archive — migrating to this domain in a follow-up edit. Until
                  then, the original is one click away.
                </p>
              </Prose>
              <div className="mt-8 border border-line bg-paper-warm p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-mute">
                  Original publication
                </p>
                <a
                  href="https://svantindia.blogspot.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 border-b border-ink pb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink transition-colors hover:border-terracotta hover:text-terracotta"
                >
                  Read on svantindia.blogspot.com →
                </a>
              </div>
            </>
          )}
        </div>
      </Section>

      {/* Related */}
      <Section background="paper-warm">
        <SectionHead>
          <div>
            <Eyebrow>Related insights</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Continue <em>reading</em>.
            </SectionTitle>
          </div>
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 self-end border-b border-ink pb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink transition-colors hover:border-terracotta hover:text-terracotta"
          >
            All insights <span aria-hidden="true">→</span>
          </Link>
        </SectionHead>

        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {related.map((r) => (
            <InsightCard key={r.slug} insight={r} />
          ))}
        </div>
      </Section>

      <CTABand />
    </main>
  );
}
