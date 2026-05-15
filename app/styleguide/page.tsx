import Image from "next/image";
import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Aside, SectionHead } from "@/components/ui/Aside";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Logomark, BrandLockup } from "@/components/ui/Logomark";
import { HeroStamp } from "@/components/ui/HeroStamp";
import { PersonaCard } from "@/components/ui/PersonaCard";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ImpactStat } from "@/components/ui/ImpactStat";
import { FounderProfile } from "@/components/ui/FounderProfile";
import { TimelineTrack } from "@/components/ui/TimelineItem";
import { LogoGrid, ProsePartnerList } from "@/components/ui/LogoTile";
import { CaseCard } from "@/components/ui/CaseCard";
import { AwardsGrid } from "@/components/ui/AwardBadge";
import { InsightCard } from "@/components/ui/InsightCard";
import { EditorialHero } from "@/components/sections/EditorialHero";
import { TrustMarquee } from "@/components/sections/TrustMarquee";
import { CTABand } from "@/components/sections/CTABand";
import { homepageImpactStats } from "@/data/impact";
import { awards } from "@/data/awards";
import { timeline } from "@/data/timeline";
import { caseStudies } from "@/data/cases";
import { founders } from "@/data/founders";
import { insights } from "@/data/insights";
import { partnersByCategory } from "@/data/partners";

export const metadata: Metadata = {
  title: "Styleguide · DEV ONLY",
  robots: { index: false, follow: false },
};

/**
 * DEV-ONLY design-system enumeration page. Not linked from the main nav.
 * Open: /styleguide
 */
export default function StyleGuidePage() {
  return (
    <main id="main">
      <Container className="py-16">
        <Eyebrow>Dev only · not linked from nav</Eyebrow>
        <SectionTitle size="md" className="mt-4">
          SVANT design system · <em>styleguide</em>
        </SectionTitle>
        <p className="mt-4 max-w-2xl font-body text-base text-ink/75">
          Every Phase 1 primitive and section block, rendered live. Update tokens
          in <code className="rounded bg-paper-warm px-1 py-0.5 font-mono text-sm">tailwind.config.ts</code>{" "}
          and types in <code className="rounded bg-paper-warm px-1 py-0.5 font-mono text-sm">lib/types.ts</code>;
          everything below updates automatically.
        </p>
      </Container>

      {/* COLOURS */}
      <Container className="py-12 border-t border-line">
        <SubHead num="01" title="Colour palette" />
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {[
            { name: "ink", hex: "#1a1814", className: "bg-ink text-paper" },
            { name: "ink-soft", hex: "#2d2822", className: "bg-ink-soft text-paper" },
            { name: "paper", hex: "#faf6ee", className: "bg-paper text-ink border border-line" },
            { name: "paper-warm", hex: "#f5ede0", className: "bg-paper-warm text-ink border border-line" },
            { name: "paper-shadow", hex: "#ebe2d2", className: "bg-paper-shadow text-ink border border-line" },
            { name: "maroon", hex: "#5a1f1a", className: "bg-maroon text-paper" },
            { name: "maroon-deep", hex: "#3d1411", className: "bg-maroon-deep text-paper" },
            { name: "terracotta", hex: "#c44d2b", className: "bg-terracotta text-paper" },
            { name: "terracotta-soft", hex: "#d97a5a", className: "bg-terracotta-soft text-paper" },
            { name: "sage", hex: "#6b7c5b", className: "bg-sage text-paper" },
            { name: "dusk", hex: "#b85c5c", className: "bg-dusk text-paper" },
            { name: "gold", hex: "#c89b3d", className: "bg-gold text-ink" },
            { name: "gold-soft", hex: "#e0bf6e", className: "bg-gold-soft text-ink" },
            { name: "line", hex: "#d4cfc4", className: "bg-line text-ink" },
            { name: "mute", hex: "#8a8276", className: "bg-mute text-paper" },
          ].map((s) => (
            <div key={s.name} className={`${s.className} p-4`}>
              <div className="font-display text-lg leading-tight">{s.name}</div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em]">
                {s.hex}
              </div>
            </div>
          ))}
        </div>
      </Container>

      {/* TYPOGRAPHY */}
      <Container className="py-12 border-t border-line">
        <SubHead num="02" title="Typography pairings" />
        <div className="grid gap-10">
          <Specimen label="Fraunces (display)">
            <p className="font-display text-display-lg font-light text-ink [&_em]:italic [&_em]:font-normal [&_em]:text-maroon">
              Rewiring <em>People</em>, <em>Process</em> &amp; <em>System</em>.
            </p>
          </Specimen>
          <Specimen label="Newsreader (body)">
            <p className="max-w-2xl font-body text-lg leading-relaxed text-ink/85">
              SVANT serves four primary audiences. UDDAN is India&rsquo;s first
              customised programme on Change Management For All — designed to
              rewire the obsolete, the doubtful, and the unproductive in our
              schools, colleges, corporates and government.
            </p>
          </Specimen>
          <Specimen label="JetBrains Mono (metadata)">
            <p className="font-mono text-sm uppercase tracking-[0.18em] text-ink/70">
              EST. 2010 · OPERATING ACROSS 8 STATES · 22,000+ TRAINED
            </p>
          </Specimen>
        </div>
      </Container>

      {/* TYPE SCALE */}
      <Container className="py-12 border-t border-line">
        <SubHead num="03" title="Type scale" />
        <div className="grid gap-6">
          <Scale label="display-xl" className="text-display-xl">Aa</Scale>
          <Scale label="display-lg" className="text-display-lg">Aa</Scale>
          <Scale label="display-md" className="text-display-md">Aa</Scale>
          <Scale label="text-2xl" className="text-2xl">Aa</Scale>
          <Scale label="text-base (body)" className="font-body text-base font-normal">
            The quick brown fox jumps over the lazy dog
          </Scale>
          <Scale label="eyebrow (mono)" className="font-mono text-eyebrow uppercase tracking-eyebrow">
            Section · Eyebrow · Label
          </Scale>
        </div>
      </Container>

      {/* PRIMITIVES */}
      <Container className="py-12 border-t border-line">
        <SubHead num="04" title="Primitives" />

        <div className="mt-4 grid gap-12">
          <Specimen label="Eyebrow">
            <div className="flex flex-wrap items-center gap-x-12 gap-y-4">
              <Eyebrow>By the numbers</Eyebrow>
              <Eyebrow withRule>Change Management · For All</Eyebrow>
              <div className="bg-ink p-4">
                <Eyebrow inverted>Inside the dark band</Eyebrow>
              </div>
              <div className="bg-ink p-4">
                <Eyebrow inverted withRule>
                  Inverted with rule
                </Eyebrow>
              </div>
            </div>
          </Specimen>

          <Specimen label="SectionTitle">
            <div className="grid gap-6">
              <SectionTitle size="sm">
                Three living <em>initiatives</em>.
              </SectionTitle>
              <SectionTitle size="md">
                Named for their parents. Built for the <em>next generation</em>.
              </SectionTitle>
              <SectionTitle size="lg" accent="terracotta">
                Rewiring <em>People</em>, Process &amp; System.
              </SectionTitle>
              <div className="bg-ink p-8">
                <SectionTitle size="md" inverted>
                  Fifteen years. <em>One million conversations.</em>
                </SectionTitle>
              </div>
            </div>
          </Specimen>

          <Specimen label="Aside + SectionHead">
            <SectionHead>
              <div>
                <Eyebrow>Start where you stand</Eyebrow>
                <SectionTitle size="sm" className="mt-3">
                  Who are <em>you</em>?
                </SectionTitle>
              </div>
              <Aside>
                SVANT serves four primary audiences. Tell us who you are, and we
                will take you to exactly what you need.
              </Aside>
            </SectionHead>
          </Specimen>

          <Specimen label="Button">
            <div className="flex flex-wrap items-center gap-4">
              <Button href="/contact" withArrow>
                Book a consultation
              </Button>
              <Button href="/uddan" variant="ghost">
                Explore UDDAN
              </Button>
              <Button href="#dark" variant="underlined">
                Underlined link
              </Button>
              <Button type="submit">Submit</Button>
            </div>
            <div className="mt-6 bg-ink p-6">
              <Button href="#" variant="ghost-inverted">
                On a dark surface
              </Button>
            </div>
          </Specimen>

          <Specimen label="Badge">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="gold">Multi-year</Badge>
              <Badge variant="maroon">Navratna</Badge>
              <Badge variant="outline">2025</Badge>
              <Badge variant="ink">Featured</Badge>
            </div>
          </Specimen>

          <Specimen label="Logomark + BrandLockup">
            <div className="flex flex-wrap items-end gap-10">
              <div className="flex flex-col items-center gap-2">
                <Logomark size={56} />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
                  default
                </span>
              </div>
              <div className="flex flex-col items-center gap-2 rounded bg-ink p-4">
                <Logomark size={56} variant="gold" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper-warm">
                  gold (footer)
                </span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Logomark size={56} variant="ink" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
                  ink (monochrome)
                </span>
              </div>
              <div className="border border-line p-4">
                <BrandLockup />
              </div>
              <div className="border border-paper/15 bg-ink p-4">
                <BrandLockup inverted />
              </div>
            </div>
          </Specimen>

          <Specimen label="HeroStamp">
            <div className="relative h-44 bg-paper-warm">
              <HeroStamp
                value="22,000+"
                label="Lives changed since 2016"
                className="right-8 top-4 -rotate-[8deg]"
              />
            </div>
          </Specimen>
        </div>
      </Container>

      {/* CARDS */}
      <Container className="py-12 border-t border-line">
        <SubHead num="05" title="Cards" />

        <div className="mt-4 grid gap-12">
          <Specimen label="PersonaCard (4 kinds)">
            <div className="grid border-y border-ink sm:grid-cols-2 lg:grid-cols-4">
              <PersonaCard
                kind="school"
                num="01 / 04"
                title="I run a school"
                description="Teacher training under NEP 2020, psychometric assessments, classroom management, career counselling. Over 21 schools have transformed with USBP."
                href="/uddan/schools"
                ctaLabel="Explore USBP"
              />
              <PersonaCard
                kind="college"
                num="02 / 04"
                title="I run a college / TPO"
                description="UPCAT career assessment, incubation centres, MDPs, paid internships, placement support. Engagements with IIT Madras, DU and Poornima."
                href="/uddan/colleges"
                ctaLabel="Explore USDP"
              />
              <PersonaCard
                kind="corporate"
                num="03 / 04"
                title="I lead HR / CSR / L&D"
                description="UCMP — 5-step behavioural training, BPR, psychometrics. Repeat partner with IICM (Coal India), EIL, TCIL, BHEL, India Post, Gallantt Ispat."
                href="/uddan/corporate"
                ctaLabel="Explore UCMP"
              />
              <PersonaCard
                kind="parent"
                num="04 / 04"
                title="I'm a parent / student"
                description="20-minute UPCAT personality test maps your child to 300+ career options. Counselling by PhD-IIT Kanpur psychologist with 30 years of practice."
                href="/uddan/upcat"
                ctaLabel="Book UPCAT"
              />
            </div>
          </Specimen>

          <Specimen label="ProjectCard (UDDAN / UTTHAN / PEHCHAN)">
            <div className="grid gap-6 md:grid-cols-3">
              <ProjectCard
                kind="uddan"
                num="Project 01"
                mark="UDDAN"
                tagline="Change Management For All"
                description="India's first customised Change Management programme — for schools, colleges, corporates, government and civic society."
                bullets={[
                  "USBP — School Booster Package",
                  "USDP — Skill Development for Colleges",
                  "UCMP — Corporate Mentorship",
                  "UPCAT — Personality Career Test",
                ]}
                href="/uddan"
                cta="Enter UDDAN"
              />
              <ProjectCard
                kind="utthan"
                num="Project 02"
                mark="UTTHAN"
                tagline="Women Empowerment & Health"
                description="Awareness workshops, healthcare camps, self-help groups, cancer support and self-defence. Includes LADO."
                bullets={[
                  "LADO — Rural Women Self-Employment",
                  "Cancer Awareness & Treatment Support",
                  "Self-Defence & Women Safety Campaigns",
                  "Psychological & Ayurvedic care",
                ]}
                href="/utthan"
                cta="Enter UTTHAN"
              />
              <ProjectCard
                kind="pehchan"
                num="Project 03"
                mark="PEHCHAN"
                tagline="Environment & Dairy"
                description="Organic farming, rainwater harvesting, herbal plantation, and dairy through cattle rearing."
                bullets={[
                  "Cow Protection · Sri Radha Baba Gaw Sewa Sansthan",
                  "Bio-Diesel from Oleaginous Yeast (R&D)",
                  "Rice Bran Oil for Cancer Prevention",
                  "Organic Farming & Rain-Water Harvesting",
                ]}
                href="/pehchan"
                cta="Enter PEHCHAN"
              />
            </div>
          </Specimen>

          <Specimen label="ImpactStat (light & inverted)">
            <div className="grid gap-0 border-y border-line sm:grid-cols-2 lg:grid-cols-4 [&>*]:border-r [&>*]:border-line [&>*:last-child]:border-r-0">
              {homepageImpactStats.slice(0, 4).map((stat) => (
                <ImpactStat key={stat.label} stat={stat} />
              ))}
            </div>
            <div className="mt-6 grid bg-ink sm:grid-cols-2 lg:grid-cols-4 [&>*]:border-r [&>*]:border-paper/15 [&>*:last-child]:border-r-0">
              {homepageImpactStats.slice(0, 4).map((stat) => (
                <ImpactStat key={stat.label} stat={stat} inverted />
              ))}
            </div>
          </Specimen>

          <Specimen label="FounderProfile">
            <div className="grid gap-16 md:grid-cols-2">
              {founders.map((f) => (
                <FounderProfile key={f.slug} founder={f} />
              ))}
            </div>
          </Specimen>

          <Specimen label="TimelineTrack">
            <div className="bg-paper-warm p-10">
              <TimelineTrack entries={timeline.slice(0, 4)} />
            </div>
          </Specimen>

          <Specimen label="LogoGrid + ProsePartnerList">
            <LogoGrid partners={partnersByCategory("psu-govt")} />
            <ProsePartnerList
              partners={partnersByCategory("psu-govt")}
              className="mt-8"
            />
          </Specimen>

          <Specimen label="CaseCard (light & inverted)">
            <div className="grid gap-6 md:grid-cols-3">
              {caseStudies.slice(0, 3).map((c) => (
                <CaseCard key={c.slug} study={c} />
              ))}
            </div>
            <div className="mt-6 bg-maroon-deep p-10">
              <div className="grid gap-6 md:grid-cols-3">
                {caseStudies.slice(3, 6).map((c) => (
                  <CaseCard key={c.slug} study={c} inverted />
                ))}
              </div>
            </div>
          </Specimen>

          <Specimen label="AwardsGrid">
            <AwardsGrid awards={awards.slice(0, 8)} />
          </Specimen>

          <Specimen label="InsightCard (regular + featured)">
            <div className="grid gap-6 md:grid-cols-3">
              {insights.slice(0, 3).map((i) => (
                <InsightCard key={i.slug} insight={i} />
              ))}
            </div>
          </Specimen>
        </div>
      </Container>

      {/* SECTION BLOCKS */}
      <Container className="py-12 border-t border-line">
        <SubHead num="06" title="Section blocks (live)" />
        <p className="max-w-2xl font-body text-base text-ink/75">
          These appear at full width below — they break out of the styleguide
          container because that&apos;s how they render on real pages.
        </p>
      </Container>

      <div className="border-t-2 border-dashed border-line">
        <p className="bg-paper-warm py-3 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
          ─ EditorialHero ─
        </p>
        <EditorialHero />
      </div>

      <div>
        <p className="bg-paper-warm py-3 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
          ─ TrustMarquee ─
        </p>
        <TrustMarquee />
      </div>

      <div>
        <p className="bg-paper-warm py-3 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
          ─ CTABand ─
        </p>
        <CTABand />
      </div>

      {/* SYNCED ASSETS */}
      <Container className="py-12 border-t border-line">
        <SubHead num="07" title="Synced assets (sample)" />
        <p className="mb-6 font-body text-sm text-ink/75">
          A handful of the 98 assets copied from <code className="rounded bg-paper-warm px-1 py-0.5 font-mono text-xs">SVANT_assets/assets/</code> into{" "}
          <code className="rounded bg-paper-warm px-1 py-0.5 font-mono text-xs">public/</code> by{" "}
          <code className="rounded bg-paper-warm px-1 py-0.5 font-mono text-xs">scripts/sync-assets.mjs</code>.
        </p>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {[
            { src: "/logos/schools/DPS-Bokaro-Logo.jpg", alt: "DPS Bokaro" },
            { src: "/logos/schools/Army-GKP.jpg", alt: "APS Gorakhpur" },
            { src: "/logos/corporate/IICM-Logo.png", alt: "IICM" },
            { src: "/logos/corporate/EIL-Logo.png", alt: "EIL" },
            { src: "/logos/corporate/India-Post-Logo.png", alt: "India Post" },
            { src: "/logos/colleges/IIT-Madras-Logo.png", alt: "IIT Madras" },
            { src: "/logos/colleges/Poornima-Group.png", alt: "Poornima" },
            { src: "/logos/colleges/MOP-Vaishnav-college-for-Women.jpg", alt: "MOP Vaishnav" },
            { src: "/branding/UDDAN-Creative-For-All.jpg", alt: "UDDAN creative" },
            { src: "/branding/UCMP.png", alt: "UCMP" },
          ].map((p) => (
            <div
              key={p.src}
              className="flex h-24 items-center justify-center border border-line bg-paper p-3"
            >
              <Image
                src={p.src}
                alt={p.alt}
                width={140}
                height={70}
                className="max-h-16 w-auto object-contain"
                unoptimized
              />
            </div>
          ))}
        </div>
      </Container>

      {/* MOTION */}
      <Section background="paper-warm" rhythm="tight">
        <SubHead num="08" title="Animations" />
        <div className="grid gap-6 sm:grid-cols-3">
          <Demo label="marquee">
            <div className="overflow-hidden border border-line bg-ink py-3">
              <div className="flex animate-marquee gap-8 whitespace-nowrap font-display text-paper">
                <span className="inline-flex items-center gap-8">
                  IICM Ranchi <span className="size-1.5 rounded-full bg-terracotta" />
                  EIL <span className="size-1.5 rounded-full bg-terracotta" />
                  TCIL <span className="size-1.5 rounded-full bg-terracotta" />
                </span>
                <span className="inline-flex items-center gap-8">
                  IICM Ranchi <span className="size-1.5 rounded-full bg-terracotta" />
                  EIL <span className="size-1.5 rounded-full bg-terracotta" />
                  TCIL <span className="size-1.5 rounded-full bg-terracotta" />
                </span>
              </div>
            </div>
          </Demo>
          <Demo label="stamp-in">
            <div className="relative h-36">
              <HeroStamp
                value="22,000+"
                label="Lives changed since 2016"
                className="right-4 top-2 -rotate-[8deg]"
              />
            </div>
          </Demo>
          <Demo label="reveal-up">
            <p className="animate-reveal-up font-display text-lg italic text-ink-soft">
              &ldquo;Editorial trust — gravitas, warmth, Indian rootedness.&rdquo;
            </p>
          </Demo>
        </div>
      </Section>
    </main>
  );
}

function SubHead({ num, title }: { num: string; title: string }) {
  return (
    <div className="mb-8">
      <Eyebrow>{num} · {title}</Eyebrow>
    </div>
  );
}

function Specimen({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
        {label}
      </p>
      <div>{children}</div>
    </section>
  );
}

function Scale({
  label,
  className,
  children,
}: {
  label: string;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-[120px_1fr] items-baseline gap-6 border-b border-line pb-4">
      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
        {label}
      </span>
      <div className={`${className} font-display text-ink`}>{children}</div>
    </div>
  );
}

function Demo({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
        {label}
      </p>
      <div className="mt-3 rounded border border-line bg-paper p-4">
        {children}
      </div>
    </div>
  );
}
