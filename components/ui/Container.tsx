import { cn } from "@/lib/cn";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  /** Apply standard horizontal padding (default true). */
  padded?: boolean;
}

/**
 * Site-width container: `max-w-site mx-auto` with optional horizontal padding.
 * Use inside `<Section>` for proper editorial gutters.
 */
export function Container({
  children,
  className,
  padded = true,
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto max-w-site",
        padded && "px-4 md:px-8",
        className,
      )}
    >
      {children}
    </div>
  );
}
