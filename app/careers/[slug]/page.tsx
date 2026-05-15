import { RouteStub } from "@/components/ui/RouteStub";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = true;

export async function generateStaticParams() {
  // Real role slugs populated in Phase 4 from data/careers.ts.
  return [] as { slug: string }[];
}

export const metadata = pageMetadata({
  title: "Role",
  description: "Open role at SVANT India.",
  path: "/careers",
});

export default function CareerPage({ params }: { params: { slug: string } }) {
  return (
    <RouteStub
      eyebrow={`Role · ${params.slug}`}
      title="Individual role template."
      phase={4}
      description="Role · scope · seniority · location · how to apply. Linkable from iimjobs."
    />
  );
}
