import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Aside, SectionHead } from "@/components/ui/Aside";
import { PhotoStrip, type StripPhoto } from "@/components/ui/PhotoStrip";

interface FieldNotesBandProps {
  photos: StripPhoto[];
  eyebrow?: string;
  title?: React.ReactNode;
  aside?: React.ReactNode;
  background?: "paper" | "paper-warm" | "paper-shadow";
}

/**
 * Editorial photo-strip section — "From the workshop floor" style.
 * A consistent way to break up text-heavy pages with real photography.
 */
export function FieldNotesBand({
  photos,
  eyebrow = "From the workshop floor",
  title,
  aside,
  background = "paper",
}: FieldNotesBandProps) {
  return (
    <Section background={background}>
      <SectionHead>
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <SectionTitle size="md" className="mt-3">
            {title ?? (
              <>
                Real photographs. <em>Real sessions</em>.
              </>
            )}
          </SectionTitle>
        </div>
        {aside && <Aside>{aside}</Aside>}
      </SectionHead>

      <PhotoStrip photos={photos} className="mt-4" />
    </Section>
  );
}
