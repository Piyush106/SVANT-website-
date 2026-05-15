import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Styleguide · DEV ONLY",
  robots: { index: false, follow: false },
};

/**
 * Dev-only design-system enumeration page.
 *
 * Not linked from the main nav. Serves as a visual regression baseline for the
 * design tokens before any real component lives. As Phases 1-2 land, every new
 * component primitive is added below in its own section.
 *
 * Open: http://localhost:3000/styleguide
 */
export default function StyleGuidePage() {
  return (
    <main className="mx-auto max-w-site px-4 py-16 md:px-8">
      <header className="border-b border-ink/20 pb-8">
        <p className="font-mono text-eyebrow uppercase text-maroon">
          Dev only · not linked from nav
        </p>
        <h1 className="mt-4 font-display text-display-md font-light text-ink accent-italic">
          SVANT design system · <em>styleguide</em>
        </h1>
        <p className="mt-4 max-w-2xl font-body text-base text-ink/75">
          Visual reference for the editorial trust token system extracted from{" "}
          <code className="rounded bg-paper-warm px-1 py-0.5 font-mono text-sm">
            SVANT_assets/_reference/index.html
          </code>
          . Component primitives land here as Phase 1 progresses.
        </p>
      </header>

      {/* COLOURS */}
      <Section title="01 · Colour palette">
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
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
              <div className="mt-1 font-mono text-[11px] uppercase tracking-mono">
                {s.hex}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* TYPOGRAPHY */}
      <Section title="02 · Typography pairings">
        <div className="grid gap-10">
          <div>
            <Label>Fraunces (display)</Label>
            <p className="mt-2 font-display text-display-lg font-light text-ink accent-italic">
              Rewiring <em>People</em>, <em>Process</em> &amp; <em>System</em>.
            </p>
          </div>
          <div>
            <Label>Newsreader (body)</Label>
            <p className="mt-2 max-w-2xl font-body text-lg leading-relaxed text-ink/85">
              SVANT serves four primary audiences. UDDAN is India&apos;s first
              customised programme on Change Management For All — designed to
              rewire the obsolete, the doubtful, and the unproductive in our
              schools, colleges, corporates and government.
            </p>
          </div>
          <div>
            <Label>JetBrains Mono (metadata)</Label>
            <p className="mt-2 font-mono text-sm uppercase tracking-mono text-ink/70">
              EST. 2010 · OPERATING ACROSS 8 STATES · 22,000+ TRAINED
            </p>
          </div>
        </div>
      </Section>

      {/* TYPE SCALE */}
      <Section title="03 · Type scale">
        <div className="grid gap-6">
          <Scale label="display-xl" className="text-display-xl">
            Aa
          </Scale>
          <Scale label="display-lg" className="text-display-lg">
            Aa
          </Scale>
          <Scale label="display-md" className="text-display-md">
            Aa
          </Scale>
          <Scale label="text-2xl" className="text-2xl">
            Aa
          </Scale>
          <Scale label="text-base" className="text-base">
            Aa Bb Cc the quick brown fox
          </Scale>
          <Scale label="eyebrow (mono)" className="font-mono text-eyebrow uppercase">
            Section · Eyebrow · Label
          </Scale>
        </div>
      </Section>

      {/* SYNCED ASSETS PROOF */}
      <Section title="04 · Synced assets (proof of sync-assets.mjs)">
        <p className="mb-6 font-body text-sm text-ink/75">
          A handful of the 98 assets copied from{" "}
          <code className="rounded bg-paper-warm px-1 py-0.5 font-mono text-xs">
            SVANT_assets/assets/
          </code>{" "}
          into <code className="rounded bg-paper-warm px-1 py-0.5 font-mono text-xs">public/</code>.
        </p>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {[
            { src: "/logos/schools/DPS-Bokaro-Logo.jpg", alt: "Delhi Public School Bokaro" },
            { src: "/logos/schools/Army-GKP.jpg", alt: "Army Public School Gorakhpur" },
            { src: "/logos/corporate/IICM-Logo.png", alt: "IICM Ranchi" },
            { src: "/logos/corporate/EIL-Logo.png", alt: "Engineers India Limited" },
            { src: "/logos/corporate/India-Post-Logo.png", alt: "India Post" },
            { src: "/logos/colleges/IIT-Madras-Logo.png", alt: "IIT Madras" },
            { src: "/logos/colleges/Poornima-Group.png", alt: "Poornima University" },
            { src: "/logos/colleges/MOP-Vaishnav-college-for-Women.jpg", alt: "MOP Vaishnav" },
            { src: "/branding/UDDAN-Creative-For-All.jpg", alt: "UDDAN — Change Management For All creative" },
            { src: "/branding/UCMP.png", alt: "UCMP" },
          ].map((p) => (
            <div key={p.src} className="flex h-24 items-center justify-center border border-line bg-paper p-3">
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
      </Section>

      {/* MOTION */}
      <Section title="05 · Animations">
        <div className="grid gap-6 sm:grid-cols-3">
          <Demo label="marquee">
            <div className="overflow-hidden border border-line bg-ink py-3">
              <div className="flex animate-marquee gap-8 whitespace-nowrap font-display text-paper">
                <span className="inline-flex items-center gap-8">
                  IICM Ranchi <span className="size-1.5 rounded-full bg-terracotta" />
                  EIL <span className="size-1.5 rounded-full bg-terracotta" />
                  TCIL <span className="size-1.5 rounded-full bg-terracotta" />
                  DMRC <span className="size-1.5 rounded-full bg-terracotta" />
                </span>
                <span className="inline-flex items-center gap-8">
                  IICM Ranchi <span className="size-1.5 rounded-full bg-terracotta" />
                  EIL <span className="size-1.5 rounded-full bg-terracotta" />
                  TCIL <span className="size-1.5 rounded-full bg-terracotta" />
                  DMRC <span className="size-1.5 rounded-full bg-terracotta" />
                </span>
              </div>
            </div>
          </Demo>
          <Demo label="stamp-in">
            <div className="relative h-36">
              <div className="absolute right-4 top-2 flex size-28 animate-stamp-in flex-col items-center justify-center rounded-full border border-maroon bg-paper text-maroon">
                <div className="font-display text-2xl font-semibold">22,000+</div>
                <div className="mt-1 px-2 text-center font-mono text-[9px] uppercase tracking-mono leading-tight">
                  Lives changed since 2016
                </div>
              </div>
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

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-16 border-t border-ink/20 pt-10">
      <h2 className="mb-8 font-mono text-eyebrow uppercase text-terracotta">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-xs uppercase tracking-mono text-mute">
      {children}
    </span>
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
      <Label>{label}</Label>
      <div className={`${className} text-ink accent-italic font-display`}>
        {children}
      </div>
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
      <Label>{label}</Label>
      <div className="mt-3 rounded border border-line bg-paper-warm p-4">
        {children}
      </div>
    </div>
  );
}
