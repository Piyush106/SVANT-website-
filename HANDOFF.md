# HANDOFF — for the SVANT team

This is the plain-English explainer for non-technical readers. Engineers reach for `README.md`. Trustees and programme staff start here.

---

## What this is

A brand-new website for **SVANT India**, built from scratch to replace the existing `svantindia.org.in`. The new site is **mobile-first, fast, image-heavy with real photographs, and factually careful** — every statistic on it can be traced back to a public source.

The current commit is **Phase 0** — the foundation. Real content lands across six phases. See the table in `README.md` for the schedule.

---

## What's already done

- The brand identity is captured in code: colours, fonts (Fraunces + Newsreader + JetBrains Mono), spacing, the paper-cream background, the editorial italic accents
- Twenty-five routes are stubbed and clickable — every page in the navigation works, just with placeholder copy
- All 98 partner logos and workshop photographs you have shared are inside the website, ready to use
- The 57 partner organisations (PSUs, schools, colleges, corporates, civic bodies) are entered into the system as a single canonical list
- A live design-system reference is browsable at `/styleguide` — useful for showing the trust what the new look feels like
- The full v2 dossier was read and every claim is mapped to either the website-2024 content, the founders' LinkedIn, the blog archive, or the Amazon book bios

---

## What's not done yet — and why

| Area | What's missing | Why | Phase |
|---|---|---|---|
| Homepage | Real hero + sections | Lands as one big port from the reference HTML mockup | 2 |
| Founder photos | Professional portraits of Rashmi & Shalini | None in the source archive — see "things we need from you" below | 3 |
| Donate button | Removed by user direction | Every donation/CSR enquiry goes through `/contact` | n/a |
| 80G page | Empty placeholder | Need scanned certificate | 5 |
| Annual reports | Empty placeholder | Need PDFs | 5 |
| Hindi content | Verified tagline only | Need professional translation OR sign-off on Hinglish drafts | 5 |
| Insights blog | No articles | 30+ posts to migrate from the old blogspot | 4 |
| Case studies | Empty templates | Six are queued (IICM, Army Public School, BCAS DU, Gallantt Ispat, India Post Payments Bank, LADO) | 4 |

---

## Things we need from the SVANT team

In rough priority order — items at the top block more downstream work.

### Blocking Phase 3 (about + founders)

1. **Founder photographs.** Either professional headshots, OR explicit permission to use the existing LinkedIn portrait photos. Without these the founders page falls back to typographic initials (RR / SR).
2. **Confirmation that there are no other trustees** beyond Rashmi & Shalini. If there are, please send names, roles, and a one-paragraph bio for each.

### Blocking Phase 4 (case studies)

3. **One quotable line from each featured partner** would dramatically lift the case studies — e.g., one sentence from Mr. S.N. Singh (IICM ED) on the Coal India workshops, or from the principal of Army Public School Gorakhpur on the EIL-sponsored programme. We can ship without these, but they would be load-bearing for credibility.

### Blocking Phase 5 (transparency)

4. **Trust registration number** under the Government of Jharkhand.
5. **80G / 12A / FCRA registration status** — confirmation in writing, and the PDF certificates if available.
6. **Annual reports / audited financials** — last 3-5 years if you have them.
7. **Auditor name** (for the transparency page).

### Useful but not blocking

8. **Year of the Asian Education Award** — currently the page just says "Recipient" without a date.
9. **Name of the UDDAN Expert Psychologist** (only "Ph.D. IIT Kanpur" is on the public record).
10. **Names of the three start-ups supported in UP-East** that created the 300+ rural jobs.
11. **Names of the Doctor Couple** behind King's Eden International School, Mau.
12. **Vikas Sahani's role** (listed on ZoomInfo as a SVANT colleague — is he a team member?).
13. **The 22 partner logos we're missing** — the institutions are listed in the prose "Also engaged with" sections of `/clients`. If you can ask them for vector logos, we'll add them; otherwise we ship without those tiles.
14. **Are the WealthTech app and OTT/audio clients publicly disclosable?** Currently named generically.

---

## How to ask for changes

There are three ways to request changes:

1. **Content fixes** — typos, wrong dates, name corrections: tell us and we update the relevant data file.
2. **New partner** — drop the logo file with us, say which category it belongs to and the engagement description. We add an entry to `data/partners.ts`.
3. **New insight or case study** — provide the text (markdown or a Word doc), the date, the author, and any photographs. We turn it into an MDX file under `content/insights/`.

For anything else — colour changes, new pages, structural redesign — that's a design conversation, not a tweak.

---

## What "launch-ready" looks like

We can launch when:

- The trust has signed off on the homepage, the about page, the three project pages, and the contact page (i.e., Phase 2-3 content)
- 80G/12A status is either confirmed (page filled) or explicitly omitted (page redirects)
- Lighthouse mobile scores hit 95/100/100/100 (performance/accessibility/best-practices/SEO)
- Founder photographs are either in place or the typographic-initials fallback is approved
- DNS for `svantindia.org.in` is ready to point at the new host

Everything else (blog migration, transparency page, case studies expansion, careers listings) can ship as v1.1 updates after launch.

---

*Last updated: Phase 0 commit · build verified clean · 29 routes compile, 96.1 kB First Load JS on every content page (well under the 150 kB budget).*
