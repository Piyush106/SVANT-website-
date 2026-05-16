import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SectionHead } from "@/components/ui/Aside";
import { Prose } from "@/components/ui/Prose";
import { CaseCard } from "@/components/ui/CaseCard";
import { HeroBanner } from "@/components/ui/HeroBanner";
import { PhotoStrip } from "@/components/ui/PhotoStrip";
import { CTABand } from "@/components/sections/CTABand";
import { caseStudies, caseStudyBySlug } from "@/data/cases";
import { caseStudyDetailBySlug } from "@/data/case-details";
import { caseCardThumbnails, caseStudyPhotos } from "@/data/photos";

export const dynamicParams = false;

export async function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const study = caseStudyBySlug(params.slug);
  if (!study)
    return pageMetadata({
      title: "Case study",
      description: "SVANT case study",
      path: "/case-studies",
    });

  return pageMetadata({
    title: study.title,
    description: study.meta,
    path: `/case-studies/${study.slug}`,
  });
}

export default function CaseStudyPage({
  params,
}: {
  params: { slug: string };
}) {
  const study = caseStudyBySlug(params.slug);
  const detail = caseStudyDetailBySlug(params.slug);
  if (!study || !detail) notFound();

  const related = caseStudies.filter((c) => c.slug !== study.slug).slice(0, 3);
  const photos = caseStudyPhotos[params.slug] ?? [];

  return (
    <main id="main">
      <PageHero
        eyebrow={`Case study · ${study.category}`}
        accent="maroon"
        title={<>{study.title}</>}
        subtitle={study.meta}
        meta={[
          { label: "Partner", value: detail.partner },
          { label: "Timeline", value: detail.timeline },
          {
            label: "Programme",
            value: detail.programme ?? "UDDAN",
          },
          { label: study.statLabel, value: study.statValue },
        ]}
      />

      {/* Hero photograph from the engagement */}
      {photos.length > 0 && (
        <Section background="paper" rhythm="tight">
          <HeroBanner
            src={photos[0].src}
            alt={photos[0].alt}
            aspect="21/9"
            caption={photos[0].caption}
            meta={`${detail.partner} · ${detail.timeline}`}
            priority
          />
        </Section>
      )}

      {/* Scope + Outcomes */}
      <Section>
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <Eyebrow>Scope of the engagement</Eyebrow>
            <SectionTitle size="sm" className="mt-3">
              What was <em>delivered</em>.
            </SectionTitle>
            <ul className="mt-6 space-y-3">
              {detail.scope.map((s) => (
                <li
                  key={s}
                  className="flex gap-3 border-b border-line pb-3 font-body text-[15px] leading-relaxed text-ink"
                >
                  <span aria-hidden="true" className="text-terracotta">
                    —
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Eyebrow>Documented outcomes</Eyebrow>
            <SectionTitle size="sm" className="mt-3">
              What <em>changed</em>.
            </SectionTitle>
            <ul className="mt-6 space-y-3">
              {detail.outcomes.map((o) => (
                <li
                  key={o}
                  className="flex gap-3 border-b border-line pb-3 font-body text-[15px] leading-relaxed text-ink"
                >
                  <span aria-hidden="true" className="text-maroon">
                    ✓
                  </span>
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Narrative */}
      <Section background="paper-warm">
        <div className="grid gap-12 md:grid-cols-[1fr_1.7fr] md:gap-20">
          <div className="md:sticky md:top-32 md:self-start">
            <Eyebrow>The engagement</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Background &amp; <em>method</em>.
            </SectionTitle>
            {detail.partnerLogo && (
              <div className="mt-10 flex h-16 w-44 items-center justify-center border border-line bg-paper p-3">
                <Image
                  src={detail.partnerLogo}
                  alt={detail.partner}
                  width={180}
                  height={80}
                  className="max-h-12 w-auto object-contain"
                  unoptimized
                />
              </div>
            )}
          </div>
          <Prose lead>
            <div dangerouslySetInnerHTML={{ __html: detail.narrative }} />
          </Prose>
        </div>
      </Section>

      {/* Photo strip from the engagement */}
      {photos.length > 1 && (
        <Section>
          <div className="mb-8">
            <p className="font-mono text-eyebrow uppercase text-maroon">
              <span className="mr-3 inline-block h-px w-8 align-middle bg-maroon" />
              Photographs from this engagement
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-display-md font-light leading-[1.05] tracking-tight text-ink [&_em]:font-normal [&_em]:italic [&_em]:text-maroon">
              On <em>the workshop floor</em>.
            </h2>
          </div>
          <PhotoStrip photos={photos.slice(1)} cols={4} />
        </Section>
      )}

      {/* Related */}
      <Section>
        <SectionHead>
          <div>
            <Eyebrow>Related cases</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              More from the <em>workshop floor</em>.
            </SectionTitle>
          </div>
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 self-end border-b border-ink pb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink transition-colors hover:border-terracotta hover:text-terracotta"
          >
            All case studies <span aria-hidden="true">→</span>
          </Link>
        </SectionHead>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {related.map((c) => {
            const thumb = caseCardThumbnails[c.slug];
            return (
              <CaseCard
                key={c.slug}
                study={c}
                imageSrc={thumb?.src}
                imageAlt={thumb?.alt}
              />
            );
          })}
        </div>
      </Section>

      <CTABand
        eyebrow={`Want a similar engagement?`}
        title={
          <>
            Tell us your specific <em>institutional gap</em>.
          </>
        }
        subtitle={`We will scope a ${detail.programme ?? "UDDAN"} engagement for your school, college, plant or department.`}
      />
    </main>
  );
}
