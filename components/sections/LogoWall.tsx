import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Aside, SectionHead } from "@/components/ui/Aside";
import { partners } from "@/data/partners";

/**
 * Static logo wall — shows every partner whose logo we have, in full colour,
 * on the dark ink band. Sits below the TrustMarquee (which carries the
 * high-prestige names that don't have logos in the asset library).
 */
export function LogoWall() {
  const withLogos = partners.filter((p) => p.logoSrc);

  return (
    <Section background="ink" rhythm="normal" withGlow>
      <SectionHead>
        <div>
          <Eyebrow inverted>Affiliations · logo wall</Eyebrow>
          <SectionTitle
            size="md"
            inverted
            accent="gold-soft"
            className="mt-3"
          >
            {withLogos.length} institutions <em>under one roof</em>.
          </SectionTitle>
        </div>
        <Aside inverted>
          Government, PSU, school, college and corporate partners. Full logo
          directory — names of every institution SVANT has documented work
          with.
        </Aside>
      </SectionHead>

      <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {withLogos.map((p) => (
          <li
            key={p.name}
            className="group flex flex-col items-center justify-center border border-paper/15 bg-paper p-5 transition-all duration-300 ease-editorial hover:-translate-y-0.5 hover:border-gold-soft"
            title={p.name}
          >
            <div className="flex h-14 w-full items-center justify-center">
              <Image
                src={p.logoSrc as string}
                alt={p.name}
                width={180}
                height={70}
                className="max-h-14 w-auto object-contain"
                unoptimized
              />
            </div>
            <p className="mt-3 line-clamp-2 text-center font-mono text-[9px] uppercase leading-tight tracking-[0.14em] text-mute">
              {p.shortName ?? p.name}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
