import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { caseStudies } from "@/data/cases";
import { insights } from "@/data/insights";
import { roles } from "@/data/careers";

/**
 * Auto-generated sitemap. Includes every static route plus every dynamically
 * generated slug from data/cases.ts, data/insights.ts, and data/careers.ts.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const now = new Date();

  const staticPaths: string[] = [
    "/",
    "/about",
    "/founders",
    "/contact",
    "/uddan",
    "/uddan/schools",
    "/uddan/colleges",
    "/uddan/corporate",
    "/uddan/upcat",
    "/utthan",
    "/utthan/lado",
    "/pehchan",
    "/impact",
    "/case-studies",
    "/clients",
    "/press",
    "/insights",
    "/get-involved",
    "/get-involved/csr",
    "/get-involved/volunteer",
    "/careers",
    "/privacy",
    "/terms",
    "/transparency",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticPaths.map((p) => ({
    url: `${base}${p}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: p === "/" ? 1.0 : 0.7,
  }));

  const caseEntries: MetadataRoute.Sitemap = caseStudies.map((c) => ({
    url: `${base}/case-studies/${c.slug}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  const insightEntries: MetadataRoute.Sitemap = insights.map((i) => ({
    url: `${base}/insights/${i.slug}`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  const careerEntries: MetadataRoute.Sitemap = roles.map((r) => ({
    url: `${base}/careers/${r.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [
    ...staticEntries,
    ...caseEntries,
    ...insightEntries,
    ...careerEntries,
  ];
}
