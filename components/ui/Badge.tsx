import { cn } from "@/lib/cn";

type BadgeVariant = "gold" | "maroon" | "outline" | "ink";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClass: Record<BadgeVariant, string> = {
  gold: "bg-gold text-paper",
  maroon: "bg-maroon text-paper",
  outline: "border border-line text-ink",
  ink: "bg-ink text-paper",
};

/**
 * Small uppercase tag — used to highlight "Multi-year", "Navratna", "AIR 158",
 * year stamps, and similar partner-distinction signals.
 */
export function Badge({ children, variant = "gold", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em]",
        variantClass[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
