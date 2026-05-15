import { Eyebrow } from "@/components/ui/Eyebrow";
import { HeroStamp } from "@/components/ui/HeroStamp";

/**
 * Homepage hero. Two-column editorial layout: massive Fraunces title left,
 * pull-quote aside right, rotating stamp badge floating top-right.
 *
 * The headline keeps the mockup's three-color em accent system:
 *   People (terracotta) · Process (maroon) · System (sage).
 */
export function EditorialHero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative mx-auto max-w-site overflow-hidden px-4 pb-20 pt-16 md:px-8 md:pb-28 md:pt-24"
    >
      <HeroStamp
        value="22,000+"
        label="Lives changed since 2016"
        className="right-4 top-24 -rotate-[8deg] md:right-8 md:top-32"
      />

      <div className="grid items-end gap-12 md:grid-cols-[1fr_0.45fr] md:gap-16">
        <div>
          <Eyebrow withRule>Change Management · For All</Eyebrow>
          <h1
            id="hero-title"
            className="mt-7 font-display text-display-xl font-light leading-[0.96] tracking-tight text-ink"
          >
            <span>Rewiring </span>
            <em className="font-normal italic text-terracotta">People</em>
            <span>,</span>
            <br />
            <em className="font-normal italic text-maroon">Process</em>
            <span> &amp; </span>
            <em className="font-normal italic text-sage">System</em>
            <br />
            <span>across rural &amp;</span>
            <br />
            <span>urban India.</span>
          </h1>

          <dl className="mt-10 max-w-2xl border-t border-ink pt-4 md:mt-8">
            {[
              {
                project: "Project UDDAN",
                detail: "Est. December 2016 · Gorakhpur, UP (E)",
              },
              {
                project: "Project UTTHAN",
                detail: "Women Empowerment & Health",
              },
              {
                project: "Project PEHCHAN",
                detail: "Environment & Dairy Management",
              },
            ].map((row) => (
              <div
                key={row.project}
                className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft"
              >
                <dt>{row.project}</dt>
                <dd className="text-mute">{row.detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        <aside className="pb-2 md:pb-4">
          <blockquote className="relative pl-5 font-display text-[22px] italic leading-snug text-ink-soft">
            <span
              aria-hidden="true"
              className="absolute left-0 top-2 bottom-2 w-0.5 bg-terracotta"
            />
            &ldquo;UDDAN is India&rsquo;s first customised programme on Change
            Management For All — designed to rewire the obsolete, the doubtful,
            and the unproductive in our schools, colleges, corporates and
            government.&rdquo;
          </blockquote>
          <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.15em] text-mute">
            — Rashmi Ranjan, Founder Trustee · Recipient, Asian Education Award
          </p>
        </aside>
      </div>
    </section>
  );
}
