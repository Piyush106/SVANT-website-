# HANDOFF — for the SVANT team

This is the plain-English explainer for non-technical readers. Engineers reach for `README.md`. Trustees and programme staff start here.

---

## What this is

A brand-new website for **SVANT India**, built from scratch to replace the existing `svantindia.org.in`. The new site is **mobile-first, fast, image-heavy with real photographs, and factually careful** — every statistic on it can be traced back to a public source.

All six build phases (0 through 6) are complete. The site is ready for trust review and deployment.

---

## What's done

### Twenty-five pages with full editorial content
- **Homepage** — hero + trust marquee + persona navigator + three projects + impact + founders + timeline + clients + cases + awards + insights + CTA
- **About** — tribute story, 6 authorised domains, timeline, founders, offices, regional spread, legal credentials
- **Founders** — full bios, 2 published books, 5 speaking engagements, founder's note
- **UDDAN landing + 4 sub-pages** — USBP (schools), USDP (colleges), UCMP (corporate), UPCAT (career test)
- **UTTHAN landing + LADO** — women's empowerment, 6 activity streams, the Gurjar Society 2018 case
- **PEHCHAN** — environment + dairy, research portfolio (rice bran oil, biodiesel, arsenic), cow-protection partnership
- **Impact** — 12 statistics, state-by-state breakdown, growth trajectory 2017-now, full source register
- **Case studies** — listing + 6 detail pages: IICM Coal India, Army Public School Gorakhpur, Bhaskaracharya College DU, Gallantt Ispat 2025, India Post Payments Bank, LADO rural women
- **Clients** — 57 partner directory across 5 categories
- **Press** — 8 awards, 4 press mentions, 6 documentaries
- **Insights** — listing + 8 article pages (4 with full MDX bodies; 4 with excerpt + blogspot link)
- **Get Involved** + CSR + Volunteer
- **Careers** — 2 senior roles (live on iimjobs) + 2 rolling internships, with detail pages
- **Contact** — full form (React Hook Form + Zod + Resend) + direct channels + 6 availability slots
- **Privacy · Terms · Transparency** — real legal copy with `Pending` markers where the trust still needs to confirm details

### Infrastructure
- Tokens, type system, brand identity baked into Tailwind + globals.css
- 25+ reusable React components (Container, Section, Eyebrow, SectionTitle, Aside, Button, Badge, Logomark, HeroStamp, PersonaCard, ProjectCard, ImpactStat, FounderProfile, TimelineItem, LogoTile, CaseCard, AwardBadge, InsightCard, BookCard, PageHero, Prose, MobileMenuToggle, SiteHeader, SiteFooter, EditorialHero, TrustMarquee, CTABand, …)
- Asset pipeline (`pnpm sync-assets`) idempotently copies the 98-file sorted asset library from `SVANT_assets/` into `public/`
- Sitemap, robots.txt, OG image — all auto-generated at build
- Custom 404 page
- Mobile menu with accessible toggle
- Skip-to-main-content link
- JSON-LD NGO schema on every page
- `prefers-reduced-motion` respected throughout
- Contact form with Zod validation, honeypot, and graceful degradation when Resend isn't configured yet

---

## What's not done — and why (each item is a "thing we need from you")

| Area | What's missing | Why |
|---|---|---|
| Founder photos | Professional portraits of Rashmi & Shalini | None in the asset archive. Falls back to typographic RR/SR initials per the mockup. |
| 80G / 12A | Real registration numbers | Pending confirmation from the trust. `/transparency` shows these as "Pending" rather than faking them. |
| Annual reports | PDF gallery | Pending — `/transparency` is wired for them. |
| Hindi long-form | Beyond the verified tagline | We use Hindi only where verified (the RBTC tagline, "लाडो"). We refuse to auto-translate. |
| Email service | Resend API key | Set `RESEND_API_KEY` in `.env.local`. Without it, the form returns a clean "service not configured" message and falls back to phone/email. |
| Logos | 22 of 57 partners | We never render a wordmark fallback (per your direction). Missing partners appear in the prose "Also engaged with…" list under each category. |
| Hosting | DNS pointing at the new site | The scaffold is host-agnostic. Pick Vercel, Netlify, Cloudflare Pages, or self-hosted Node. |

---

## Things we need from the SVANT team

In rough priority order — items at the top block more downstream work.

### Blocking launch

1. **`RESEND_API_KEY`.** Sign up at [resend.com](https://resend.com), verify your sending domain (svantindia.org.in), grab an API key, paste it into the host's environment variables. Without this the contact form returns 503 with the fallback message — it won't crash, but new inquiries won't auto-route to your inboxes.
2. **Founder photographs.** Send professional headshots, or written permission to use the existing LinkedIn portraits, or accept the typographic initials at launch and add real photos later.
3. **DNS pointing.** Move `svantindia.org.in` to the new host once you've previewed and approved the site.

### Required before launch claims accuracy

4. **80G / 12A registration status** — confirmation in writing, and the PDF certificates if available. The `/transparency` page currently shows these as Pending.
5. **Trust registration number** under the Government of Jharkhand.
6. **Annual reports / audited financials** — last 3-5 years if you have them.
7. **Auditor name** for the transparency page.

### Useful but not blocking

8. **Year of the Asian Education Award** — currently the page just says "Recipient" without a date.
9. **Name of the UDDAN Expert Psychologist** (only "Ph.D. IIT Kanpur" is on the public record).
10. **Names of the three start-ups supported in UP-East** that created the 300+ rural jobs.
11. **Names of the Doctor Couple** behind King's Eden International School, Mau.
12. **Vikas Sahani's role** (listed on ZoomInfo as a SVANT colleague — is he a team member?).
13. **The 22 partner logos we're missing** — listed in prose currently. If you can ask them for vector logos, we'll add them.
14. **Are the WealthTech app and OTT/audio clients publicly disclosable?** Currently named generically.

---

## How to make changes after launch

### Content fixes (typos, name corrections, dates)

Edit the relevant file in `data/` (e.g., `data/partners.ts`, `data/awards.ts`, `data/timeline.ts`, `data/insights.ts`, `data/careers.ts`, `data/founders.ts`, `data/books.ts`, `data/cases.ts`, `data/case-details.ts`). Each entry is plain TypeScript; the file structure is human-readable.

### Add a new partner

1. Drop the logo file under `SVANT_assets/assets/{schools|corporate|partners}/`.
2. Run `pnpm sync-assets` — copies into `public/logos/{schools|corporate|colleges}/`.
3. Add an entry to `data/partners.ts` typed against `Partner`. Set `logoSrc` only if you actually have the file in `/public/logos/`.

### Add a new insight / blog post

1. Create `content/insights/<slug>.mdx` with frontmatter (`title`, `excerpt`, `author`, `date`, `bucket`, `category`).
2. Add the matching preview entry to `data/insights.ts`. The slug must match exactly.
3. The `/insights/[slug]` route picks up the MDX automatically.

### Add a new case study

1. Add the listing entry to `data/cases.ts`.
2. Add the detail entry to `data/case-details.ts` with the same slug.
3. The `/case-studies/[slug]` route generates statically at next build.

### Update a statistic

Each impact statistic in `data/impact.ts` has a `source` field of type `DataSource` (defined in `lib/site.ts`). Update both fields together — never the value alone. The source register on `/impact` updates automatically.

---

## What "launch-ready" looks like

The site is ready to launch when:

- ✓ All six phases are complete (they are)
- ✓ Build is clean — `pnpm build` produces 41 routes with no errors (currently passes)
- ✓ Every statistic carries a `data-source` attribute (it does)
- ✓ Logos either render or sit in the prose list — no wordmark fallbacks (correct)
- ✓ No payment gateway anywhere (correct)
- ✓ Contact form ready and degrades gracefully when Resend isn't configured (yes)
- ⚠ `RESEND_API_KEY` set on the production host (you need to do this)
- ⚠ Founder photos in place OR initials fallback accepted (you decide)
- ⚠ 80G / 12A pages have real data OR explicit "pending" notes that the trust has approved (currently the latter)
- ⚠ DNS pointed at the new host (you do this last)

The three warning items are the only things between this commit and a live `svantindia.org.in`.

---

*Last updated at the Phase 6 commit. Build verified clean: 41 routes, ≤ 134 kB First Load JS on every page (well under the 150 kB budget), 6 phases shipped.*
