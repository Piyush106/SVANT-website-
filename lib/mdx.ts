import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

const CONTENT_DIR = path.join(process.cwd(), "content", "insights");

export interface InsightFrontmatter {
  title: string;
  excerpt: string;
  author: string;
  date: string;
  bucket: "UDDAN" | "UTTHAN" | "PEHCHAN" | "Founder";
  category: string;
  featured?: boolean;
  originalUrl?: string;
  mentor?: string;
}

export interface LoadedInsight {
  slug: string;
  frontmatter: InsightFrontmatter;
  body: string;
}

/**
 * Read a single insight MDX file by slug. Returns null if not found, so the
 * route can fall back to the data/insights.ts excerpt + a migration note.
 */
export async function loadInsightFile(slug: string): Promise<LoadedInsight | null> {
  try {
    const raw = await readFile(
      path.join(CONTENT_DIR, `${slug}.mdx`),
      "utf-8",
    );
    const { data, content } = matter(raw);
    return {
      slug,
      frontmatter: data as InsightFrontmatter,
      body: content,
    };
  } catch {
    return null;
  }
}

/**
 * List all MDX slugs in `content/insights/`. Use only for filesystem-level
 * checks; canonical insight metadata lives in `data/insights.ts`.
 */
export async function listInsightFileSlugs(): Promise<string[]> {
  try {
    const files = await readdir(CONTENT_DIR);
    return files
      .filter((f) => f.endsWith(".mdx"))
      .map((f) => f.replace(/\.mdx$/, ""));
  } catch {
    return [];
  }
}
