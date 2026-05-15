# SVANT India — official website

Production website for **Surya Veena Adarsh Niketan Trust (SVANT India)** — a 15-year-old Indian non-profit running UDDAN, UTTHAN and PEHCHAN. Replaces the legacy SitePad site at `svantindia.org.in`.

This repo is **Phase 0 of 6** — the scaffold is complete; real content lands in Phases 1-6 (see `CLAUDE_CODE_PROMPT.md` §8 in the sibling `SVANT_assets/` folder for the phase plan).

---

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 · App Router · TypeScript (strict) |
| Styling | Tailwind CSS 3.4 + CSS variables |
| Fonts | Fraunces · Newsreader · JetBrains Mono (via `next/font/google`) |
| Forms | React Hook Form + Zod *(landing Phase 5)* |
| Email | Resend *(landing Phase 5)* |
| Content | MDX in `/content/insights/` *(landing Phase 4)* |
| Hosting | Host-agnostic scaffold — no Vercel-only features |
| Package manager | pnpm 11 (via corepack or `npm i -g pnpm`) |

## Run locally

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

Other scripts:

```bash
pnpm build         # production build
pnpm typecheck     # tsc --noEmit
pnpm lint          # next lint
pnpm format        # prettier --write
pnpm sync-assets   # copy SVANT_assets/* → public/
```

## Project structure

```
svant-website/
├── app/                     # Next.js App Router pages
│   ├── (each route)/page.tsx
│   ├── layout.tsx           # root layout, next/font + JSON-LD
│   ├── not-found.tsx        # custom 404
│   ├── styleguide/page.tsx  # DEV ONLY — design system reference
│   └── globals.css          # Tailwind + paper texture
├── components/
│   ├── ui/                  # primitives (RouteStub, etc.)
│   └── sections/            # full editorial section blocks (Phase 1+)
├── content/insights/        # MDX articles (Phase 4)
├── data/
│   ├── partners.ts          # canonical 57-entry partner list
│   └── …                    # impact.ts, awards.ts, timeline.ts (Phase 1+)
├── docs/
│   └── voice-guide.md       # tone, register, Hindi/Hinglish guidance
├── lib/
│   ├── cn.ts                # className helper (clsx + tailwind-merge)
│   ├── seo.ts               # Metadata + JSON-LD helpers
│   ├── site.ts              # site-wide constants (contact, social, etc.)
│   └── types.ts             # shared TypeScript types
├── public/                  # images, logos, hero, branding (synced from SVANT_assets/)
├── scripts/
│   └── sync-assets.mjs      # copies SVANT_assets/* → public/
├── tailwind.config.ts       # design tokens
├── next.config.mjs
├── tsconfig.json (strict)
├── .eslintrc.json
├── .prettierrc.json
└── HANDOFF.md               # plain-English handoff for non-technical team
```

## Asset pipeline

The SVANT image archive (~179MB) is **not in this repo** — it lives in a sibling folder `../SVANT_assets/` containing the photographer originals, partner logos, brand creatives, and the reference design mockup. The repo only tracks the optimised copies that live in `public/`.

To re-sync after the trust adds new photos:

```bash
pnpm sync-assets
```

This idempotently copies:
- `SVANT_assets/assets/branding/*`   → `public/branding/`
- `SVANT_assets/assets/hero/*`       → `public/hero/`
- `SVANT_assets/assets/schools/*`    → `public/logos/schools/`
- `SVANT_assets/assets/corporate/*`  → `public/logos/corporate/`
- `SVANT_assets/assets/partners/*`   → `public/logos/colleges/`
- `SVANT_assets/assets/events/*`     → `public/images/events/`
- `SVANT_assets/assets/legacy/*`     → `public/images/legacy/`
- `SVANT_assets/assets/gallery/*`    → `public/images/gallery/`
- `SVANT_assets/assets/team/*`       → `public/founders/`

`_raw/` and `_to-redesign/` are intentionally excluded.

## Editorial rules — non-negotiable

1. **Never invent a fact.** Source from the Content Bible (`SVANT_assets/CLAUDE_CODE_PROMPT.md` §6) or the v2 dossier supplement (`SVANT_assets/00_facts-supplement.md`). If neither lists it, ask the trust.
2. **Every statistic gets a `data-source` attribute** in the rendered HTML — values listed in `lib/site.ts` as `DataSource`.
3. **Logo wall is logos-only** — no Fraunces wordmark fallback. Partners without a logo appear in a prose "Also engaged with…" list per category. This is a user-directed override of the original prompt.
4. **No payment gateway.** Donations, CSR and engagement inquiries all route through `/contact`.
5. **No auto-translated Hindi.** Verified Devanagari only — currently the trust's tagline plus standard Indian-NGO usage. Hinglish where natural for student/community-facing surfaces. See `docs/voice-guide.md`.

## Adding a new partner

1. If the institution has a logo, drop the file under `SVANT_assets/assets/{schools,corporate,partners}/` and re-run `pnpm sync-assets`.
2. Add a new entry to `data/partners.ts` (typed against `Partner` in `lib/types.ts`). Set `logoSrc` only if the logo file actually exists in `public/logos/`.
3. If `logoSrc` is omitted, the partner appears in the prose list — never as a wordmark tile.

## Adding a new insight

*(Phase 4 — once MDX is wired up)*

1. Create `content/insights/<slug>.mdx` with frontmatter: `title`, `excerpt`, `date`, `category`, `bucket`, `author`.
2. Add a corresponding entry to `data/insights.ts` for the index page.

## Updating a statistic

Each impact statistic in `data/impact.ts` carries a `source` field of type `DataSource`. Update the value and the source together — never the value alone.

## What's left before launch

See `CLAUDE_CODE_PROMPT.md` §11 ("What 'done' looks like") and the **OUTSTANDING ITEMS** section of `HANDOFF.md`. Highlights:
- Founder photos for `/founders` and the homepage portrait blocks
- 80G / 12A certificates for `/transparency`
- Annual reports for `/transparency`
- Trust registration number for the footer
- Hindi copy beyond the verified tagline
- Logo permission audit before launch

## Phase plan

| Phase | Deliverable | Status |
|---|---|---|
| 0 | Scaffold, tokens, asset sync, route stubs | ✓ |
| 1 | Design system primitives + sections | ✓ |
| 2 | Homepage port from `_reference/index.html` | ✓ |
| 3 | About · Founders · UDDAN/UTTHAN/PEHCHAN + sub-pages | ✓ |
| 4 | Impact · Case studies · Clients · Press | ✓ |
| 5 | Insights migration · Get-involved · Careers · Contact form | ✓ |
| 6 | Sitemap · Robots · OG image · Legal · Final docs | ✓ |

## Environment variables

Copy `.env.example` to `.env.local` and fill in real values. Never commit `.env.local`.

- `RESEND_API_KEY` — Required for the contact form to send email. Without it, the form returns a clear "service not configured" message and falls back to the listed phone/email channels.
- `RESEND_FROM_EMAIL` — Optional. Defaults to `SVANT website <noreply@svantindia.org.in>`. Must be a verified sender on Resend.
- `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` — Optional. Set to enable Plausible analytics.

## SEO surfaces

- `app/sitemap.ts` — Auto-generated from all static routes + dynamic case study, insight and career slugs. Served at `/sitemap.xml`.
- `app/robots.ts` — Allows all crawlers; disallows `/styleguide` and `/api/*`. Served at `/robots.txt`.
- `app/opengraph-image.tsx` — Edge-rendered OG fallback image at 1200×630, used by every page that doesn't define its own.
- Every page exports `Metadata` via `pageMetadata()` in `lib/seo.ts` — consistent OG/Twitter cards and canonical URLs.
- NGO JSON-LD is injected into the root layout so every page advertises the organisation schema.

## Deployment

The scaffold is host-agnostic. To deploy:

1. Set the env vars above on your host.
2. `pnpm install && pnpm build` — builds 41 routes, the OG image, and a sitemap.
3. Host the `.next` output. `pnpm start` serves it. For Vercel: `vercel deploy` works without changes.
4. Point `svantindia.org.in` DNS at the host.
5. Verify `https://svantindia.org.in/sitemap.xml` and `/robots.txt`.
6. Submit the sitemap in Google Search Console.
