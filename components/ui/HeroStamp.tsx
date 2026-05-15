import { cn } from "@/lib/cn";

interface HeroStampProps {
  value: string;
  label: string;
  className?: string;
}

/**
 * Circular "stamp" badge — the rotating "22,000+ lives changed" mark over the
 * hero. Animates in with the `stamp-in` keyframe defined in tailwind.config.ts.
 */
export function HeroStamp({ value, label, className }: HeroStampProps) {
  return (
    <div
      className={cn(
        "absolute z-10 flex size-36 animate-stamp-in flex-col items-center justify-center rounded-full border border-maroon bg-paper text-maroon",
        className,
      )}
    >
      <div className="font-display text-[34px] font-semibold leading-none">
        {value}
      </div>
      <div className="mt-1.5 max-w-[110px] px-2 text-center font-mono text-[9px] uppercase leading-[1.3] tracking-[0.18em]">
        {label}
      </div>
    </div>
  );
}
