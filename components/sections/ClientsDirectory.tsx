import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Aside, SectionHead } from "@/components/ui/Aside";
import { Section } from "@/components/ui/Section";
import { LogoGrid, ProsePartnerList } from "@/components/ui/LogoTile";
import {
  partners,
  partnersByCategory,
  categoryLabels,
} from "@/data/partners";
import type { Partner } from "@/lib/types";

interface ClientsDirectoryProps {
  /** Optional filter — useful for narrowing on `/clients` filter views. */
  categories?: Array<Partner["category"]>;
  /** Hide the section head (when embedded under a custom heading). */
  bareHead?: boolean;
}

const allCategories: Array<Partner["category"]> = [
  "psu-govt",
  "school",
  "college",
  "corporate",
  "civic",
];

export function ClientsDirectory({
  categories = allCategories,
  bareHead = false,
}: ClientsDirectoryProps) {
  return (
    <Section id="clients">
      {!bareHead && (
        <SectionHead>
          <div>
            <Eyebrow>Affiliations &amp; partnerships</Eyebrow>
            <SectionTitle size="md" className="mt-3">
              Every institution we have walked{" "}
              <em>through the door</em> of.
            </SectionTitle>
          </div>
          <Aside>
            Names of every documented school, college, PSU, corporate and
            government body SVANT has trained or consulted with — listed by
            category. Logos shown where we have them; text-only entries appear
            below each grid.
          </Aside>
        </SectionHead>
      )}

      <div className="mt-4 grid gap-14">
        {categories.map((cat) => {
          const items = partnersByCategory(cat);
          const total = items.length;
          if (total === 0) return null;
          return (
            <div key={cat} className="border-t border-ink pt-8">
              <div className="mb-7 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-[28px] font-normal text-ink">
                  {categoryLabels[cat]}
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
                  {total} documented
                </span>
              </div>
              <LogoGrid partners={items} />
              <ProsePartnerList partners={items} className="mt-8" />
            </div>
          );
        })}
      </div>
    </Section>
  );
}

export function totalPartnerCount() {
  return partners.length;
}
