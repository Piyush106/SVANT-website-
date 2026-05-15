import { RouteStub } from "@/components/ui/RouteStub";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About the Trust",
  description:
    "Surya Veena Adarsh Niketan Trust — a 15-year-old non-profit named for the founders' parents, Mr. Surya Nandan Sinha and Mrs. Veena Sinha. Story, trustees, timeline.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <RouteStub
      eyebrow="About · The Trust"
      title="Named for their parents. Built for the next generation."
      phase={3}
      description="Tribute to Surya & Veena Sinha · founders' story · trustees · 15-year working chronology · legal credentials."
    />
  );
}
