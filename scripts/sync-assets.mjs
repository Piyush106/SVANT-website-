#!/usr/bin/env node
/**
 * Sync sorted SVANT assets from `../SVANT_assets/assets/` into `public/`.
 *
 * Idempotent: re-running overwrites destination files but does not delete extras.
 * Source layout (per assets/README.md):
 *   branding/   — SVANT trust logo + UDDAN program creatives          → public/branding/
 *   hero/       — wide page-top banner strips                          → public/hero/
 *   schools/    — school client logos                                  → public/logos/schools/
 *   corporate/  — corporate / PSU client logos                         → public/logos/corporate/
 *   partners/   — college + govt + higher-ed logos                     → public/logos/colleges/
 *   events/     — on-ground workshop photos (Dec 2016 onward)          → public/images/events/
 *   legacy/     — pre-UDDAN photos (2010-2015)                         → public/images/legacy/
 *   gallery/    — news clippings + outreach                            → public/images/gallery/
 *   team/       — founder portraits (currently empty)                  → public/founders/
 *   _raw/       — original untouched copies                            (SKIPPED)
 *   _to-redesign/ — low-quality placeholders flagged for replacement   (SKIPPED)
 */

import { cp, mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const assetsRoot = path.resolve(projectRoot, "..", "SVANT_assets", "assets");
const publicRoot = path.resolve(projectRoot, "public");

const mappings = [
  { from: "branding", to: "branding" },
  { from: "hero", to: "hero" },
  { from: "schools", to: "logos/schools" },
  { from: "corporate", to: "logos/corporate" },
  { from: "partners", to: "logos/colleges" },
  { from: "events", to: "images/events" },
  { from: "legacy", to: "images/legacy" },
  { from: "gallery", to: "images/gallery" },
  { from: "team", to: "founders" },
];

const SKIP_PATTERNS = [/\.md$/i, /\.txt$/i, /^\./];

async function exists(p) {
  try {
    await stat(p);
    return true;
  } catch {
    return false;
  }
}

async function countFiles(dir) {
  try {
    const entries = await readdir(dir, { withFileTypes: true });
    let count = 0;
    for (const e of entries) {
      if (SKIP_PATTERNS.some((re) => re.test(e.name))) continue;
      if (e.isFile()) count += 1;
    }
    return count;
  } catch {
    return 0;
  }
}

async function syncOne({ from, to }) {
  const src = path.join(assetsRoot, from);
  const dest = path.join(publicRoot, to);

  if (!(await exists(src))) {
    console.warn(`  [skip] source missing: ${from}`);
    return { from, to, copied: 0, skipped: true };
  }

  await mkdir(dest, { recursive: true });

  const entries = await readdir(src, { withFileTypes: true });
  let copied = 0;
  for (const entry of entries) {
    if (SKIP_PATTERNS.some((re) => re.test(entry.name))) continue;
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isFile()) {
      await cp(s, d);
      copied += 1;
    }
  }
  return { from, to, copied, skipped: false };
}

async function main() {
  if (!(await exists(assetsRoot))) {
    console.error(`Source not found: ${assetsRoot}`);
    console.error("Ensure SVANT_assets/ sits beside svant-website/.");
    process.exit(1);
  }

  console.log(`Syncing assets`);
  console.log(`  src: ${assetsRoot}`);
  console.log(`  dst: ${publicRoot}`);
  console.log("");

  const results = [];
  for (const m of mappings) {
    const expected = await countFiles(path.join(assetsRoot, m.from));
    const r = await syncOne(m);
    results.push({ ...r, expected });
    const tag = r.skipped ? "skip" : "ok  ";
    console.log(
      `  [${tag}] ${m.from.padEnd(11)} → ${m.to.padEnd(22)} ${r.copied}/${expected} files`,
    );
  }

  const total = results.reduce((s, r) => s + r.copied, 0);
  console.log(`\nDone. ${total} files copied across ${results.length} folders.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
