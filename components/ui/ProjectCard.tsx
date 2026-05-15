import Link from "next/link";
import { cn } from "@/lib/cn";

export type ProjectKind = "uddan" | "utthan" | "pehchan";

interface ProjectCardProps {
  num: string;
  kind: ProjectKind;
  mark: string;
  tagline: string;
  description: string;
  bullets: string[];
  href: string;
  cta?: string;
}

const accentClass: Record<ProjectKind, { border: string; mark: string }> = {
  uddan: { border: "border-t-maroon", mark: "text-maroon" },
  utthan: { border: "border-t-dusk", mark: "text-dusk" },
  pehchan: { border: "border-t-sage", mark: "text-sage" },
};

/**
 * UDDAN / UTTHAN / PEHCHAN card — sits in the homepage three-project stack
 * and in any project-listing surface across the site.
 */
export function ProjectCard({
  num,
  kind,
  mark,
  tagline,
  description,
  bullets,
  href,
  cta = "Enter",
}: ProjectCardProps) {
  const a = accentClass[kind];
  return (
    <Link
      href={href}
      className={cn(
        "group flex h-full flex-col border-t-4 bg-paper p-9 pt-12 transition-all duration-500 ease-editorial",
        "hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-20px_rgba(26,24,20,0.2)]",
        a.border,
      )}
    >
      <div className="font-display text-[14px] text-mute">{num}</div>
      <div
        className={cn(
          "mt-2 font-display text-[64px] font-light leading-none tracking-[-0.04em]",
          a.mark,
        )}
      >
        {mark}
      </div>
      <p className="mt-2 font-display text-[18px] italic text-ink-soft">
        &ldquo;{tagline}&rdquo;
      </p>
      <p className="mt-6 font-body text-[15px] leading-relaxed text-ink-soft">
        {description}
      </p>
      <ul className="mt-6 flex-1 list-none space-y-2 border-t border-line pt-5">
        {bullets.map((b) => (
          <li
            key={b}
            className="flex items-start gap-3 font-body text-[13px] text-ink-soft"
          >
            <span className="shrink-0 text-terracotta">—</span>
            <span>{b}</span>
          </li>
        ))}
      </ul>
      <span className="mt-7 inline-flex items-center gap-2 border-b border-ink pb-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink">
        {cta}
        <span
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:translate-x-1"
        >
          →
        </span>
      </span>
    </Link>
  );
}
