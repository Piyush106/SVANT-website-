import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SectionHead } from "@/components/ui/Aside";
import { Prose } from "@/components/ui/Prose";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { CTABand } from "@/components/sections/CTABand";
import { roles, roleBySlug } from "@/data/careers";

export const dynamicParams = false;

export async function generateStaticParams() {
  return roles.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const role = roleBySlug(params.slug);
  if (!role)
    return pageMetadata({
      title: "Role",
      description: "Open role at SVANT India",
      path: "/careers",
    });
  return pageMetadata({
    title: role.title,
    description: role.summary,
    path: `/careers/${role.slug}`,
  });
}

export default function CareerPage({
  params,
}: {
  params: { slug: string };
}) {
  const role = roleBySlug(params.slug);
  if (!role) notFound();

  const related = roles.filter((r) => r.slug !== role.slug).slice(0, 3);

  return (
    <main id="main">
      <PageHero
        eyebrow={`${role.kind === "leadership" ? "Senior role" : role.kind === "internship" ? "Paid internship" : "Operations"} · ${role.function}`}
        accent="maroon"
        title={<>{role.title}</>}
        subtitle={role.summary}
        meta={[
          { label: "Location", value: role.location },
          { label: "Experience", value: role.experience },
          { label: "Posted", value: role.posted },
          {
            label: "Status",
            value: role.status === "active" ? "Open" : role.status === "rolling" ? "Rolling intake" : "Closed",
          },
        ]}
      />

      {/* Body */}
      <Section>
        <div className="grid gap-12 md:grid-cols-[1fr_1.7fr] md:gap-20">
          <div className="md:sticky md:top-32 md:self-start">
            <Eyebrow>About this role</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Scope &amp; <em>fit</em>.
            </SectionTitle>
            <div className="mt-6 flex flex-wrap gap-2">
              {role.status === "active" && <Badge variant="maroon">Open</Badge>}
              {role.status === "rolling" && (
                <Badge variant="outline">Rolling intake</Badge>
              )}
              <Badge variant="outline">{role.experience}</Badge>
              <Badge variant="outline">{role.location}</Badge>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {role.applyUrl ? (
                <Button href={role.applyUrl} withArrow>
                  Apply on iimjobs
                </Button>
              ) : (
                <Button href="/contact" withArrow>
                  Apply via SVANT
                </Button>
              )}
              <Button
                href="mailto:rashmiranjan@svantindia.org.in"
                variant="ghost"
              >
                Email the team
              </Button>
            </div>

            {role.compensation && (
              <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
                Compensation: {role.compensation}
              </p>
            )}
          </div>

          <div>
            <Prose lead>
              {role.description.split("\n\n").map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </Prose>

            <div className="mt-10 border-t border-line pt-6">
              <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-terracotta">
                Requirements
              </p>
              <ul className="space-y-3">
                {role.requirements.map((r) => (
                  <li
                    key={r}
                    className="flex gap-3 border-b border-line pb-3 font-body text-[15px] leading-relaxed text-ink"
                  >
                    <span aria-hidden="true" className="text-terracotta">
                      —
                    </span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Related */}
      <Section background="paper-warm">
        <SectionHead>
          <div>
            <Eyebrow>Other roles</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Open at <em>SVANT now</em>.
            </SectionTitle>
          </div>
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 self-end border-b border-ink pb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink transition-colors hover:border-terracotta hover:text-terracotta"
          >
            All roles <span aria-hidden="true">→</span>
          </Link>
        </SectionHead>

        <ul className="mt-4 grid gap-px border border-line bg-line">
          {related.map((r) => (
            <li
              key={r.slug}
              className="grid gap-2 bg-paper px-6 py-5 hover:bg-paper-warm md:grid-cols-[1fr_180px_auto] md:items-center"
            >
              <Link
                href={`/careers/${r.slug}`}
                className="font-display text-[18px] font-normal text-ink hover:text-terracotta"
              >
                {r.title}
              </Link>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mute md:self-center">
                {r.location}
              </p>
              <Link
                href={`/careers/${r.slug}`}
                className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink hover:text-terracotta md:self-center"
              >
                Open →
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CTABand />
    </main>
  );
}
