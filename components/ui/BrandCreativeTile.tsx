import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

interface BrandCreativeTileProps {
  src: string;
  alt: string;
  code: string;
  title: string;
  audience: string;
  description: string;
  facts?: string;
  href: string;
}

/**
 * Tile for a UDDAN sub-programme brand creative (UCMP/USDP/USBP/UPCAT).
 * These source images are roughly square aspect, so the creative is rendered
 * with object-contain on a paper-warm panel — no awkward cropping.
 */
export function BrandCreativeTile({
  src,
  alt,
  code,
  title,
  audience,
  description,
  facts,
  href,
}: BrandCreativeTileProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex h-full flex-col overflow-hidden border border-line bg-paper transition-all duration-500 ease-editorial",
        "hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-20px_rgba(26,24,20,0.2)]",
      )}
    >
      <div className="relative flex aspect-[4/3] w-full items-center justify-center bg-paper-warm p-6">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
          className="object-contain p-4 transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
          unoptimized
        />
      </div>
      <div className="flex flex-1 flex-col p-7">
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-terracotta">
          {audience}
        </p>
        <h3 className="mt-3 font-display text-[40px] font-light leading-none tracking-tight text-maroon">
          {code}
        </h3>
        <p className="mt-2 font-display text-[17px] italic text-ink-soft">
          {title}
        </p>
        <p className="mt-4 flex-1 font-body text-[14px] leading-relaxed text-ink-soft">
          {description}
        </p>
        {facts && (
          <p className="mt-5 border-t border-line pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
            {facts}
          </p>
        )}
        <span className="mt-5 inline-flex items-center gap-2 self-start border-b border-ink pb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink">
          Open {code}
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </span>
      </div>
    </Link>
  );
}
