import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { site } from "@/lib/site";

interface CTABandProps {
  eyebrow?: string;
  title?: React.ReactNode;
  subtitle?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}

/**
 * Bordered "take the next step" call-to-action band. Per user direction the
 * primary action defaults to a phone link (no donate flow) — every monetary
 * conversation routes through /contact.
 */
export function CTABand({
  eyebrow = "Take the next step",
  title,
  subtitle = "For schools, colleges, plants, or policy bodies — book a no-obligation consultation with the SVANT team.",
  primary,
  secondary,
}: CTABandProps) {
  const resolvedPrimary = primary ?? {
    label: "Book a consultation",
    href: "/contact",
  };
  const resolvedSecondary = secondary ?? {
    label: `Call ${site.contact.phones[0]}`,
    href: `tel:${site.contact.phones[0].replace(/\s/g, "")}`,
  };

  return (
    <section className="border-y border-line bg-paper">
      <div className="mx-auto max-w-3xl px-4 py-24 text-center md:px-8 md:py-32">
        <div className="flex justify-center">
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
        <h2 className="mt-7 font-display text-display-lg font-light leading-[1.1] tracking-tight text-ink [&_em]:font-normal [&_em]:italic [&_em]:text-maroon">
          {title ?? (
            <>
              Three calls. One <em>workshop</em>.
              <br />
              Lasting change.
            </>
          )}
        </h2>
        <p className="mx-auto mt-5 max-w-xl font-display text-[20px] italic text-ink-soft">
          {subtitle}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button href={resolvedPrimary.href} withArrow>
            {resolvedPrimary.label}
          </Button>
          <Button href={resolvedSecondary.href} variant="ghost">
            {resolvedSecondary.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
