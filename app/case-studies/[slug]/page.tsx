import { RouteStub } from "@/components/ui/RouteStub";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = true;

export async function generateStaticParams() {
  // Real case-study slugs populated in Phase 3.
  return [] as { slug: string }[];
}

export const metadata = pageMetadata({
  title: "Case Study",
  description: "Long-form case file from an SVANT engagement.",
  path: "/case-studies",
});

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  return (
    <RouteStub
      eyebrow={`Case study · ${params.slug}`}
      title="Individual case study template."
      phase={3}
      description="Header · scope · method · outcome · photos · quote. Source MDX from /content/case-studies/."
    />
  );
}
