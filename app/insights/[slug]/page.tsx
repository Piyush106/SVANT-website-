import { RouteStub } from "@/components/ui/RouteStub";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = true;

export async function generateStaticParams() {
  // Real insight slugs populated in Phase 4 from /content/insights/*.mdx.
  return [] as { slug: string }[];
}

export const metadata = pageMetadata({
  title: "Insight",
  description: "Long-form essay from the SVANT desk.",
  path: "/insights",
});

export default function InsightPage({ params }: { params: { slug: string } }) {
  return (
    <RouteStub
      eyebrow={`Insight · ${params.slug}`}
      title="Individual insight article template."
      phase={4}
      description="MDX renderer · title · byline · running text · pull-quotes · related insights."
    />
  );
}
