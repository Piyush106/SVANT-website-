import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "ghost" | "ghost-inverted" | "underlined";
type Size = "md" | "lg";

interface BaseProps {
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  /** Trailing chevron arrow (→). */
  withArrow?: boolean;
}

interface LinkButtonProps extends BaseProps {
  href: string;
  type?: never;
  onClick?: never;
  disabled?: never;
}

interface NativeButtonProps extends BaseProps {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
}

type ButtonProps = LinkButtonProps | NativeButtonProps;

const variantClass: Record<Variant, string> = {
  primary:
    "bg-ink text-paper border border-transparent hover:bg-terracotta",
  ghost:
    "bg-transparent text-ink border border-ink hover:bg-ink hover:text-paper",
  "ghost-inverted":
    "bg-transparent text-paper border border-paper hover:bg-paper hover:text-ink",
  underlined:
    "bg-transparent text-ink border-0 border-b border-ink pb-1 px-0 hover:text-terracotta hover:border-terracotta rounded-none",
};

const sizeClass: Record<Size, string> = {
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

const baseClass =
  "inline-flex items-center gap-2 font-body transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta";

function isExternal(href: string) {
  return /^(https?:|mailto:|tel:)/i.test(href);
}

/**
 * Editorial action. Internal hrefs render as `<Link>`; external + tel/mailto
 * render as `<a target="_blank">` (except tel/mailto which stay current-tab).
 *
 *   <Button href="/contact" withArrow>Book a consultation</Button>
 *   <Button variant="ghost" href="/uddan">Explore UDDAN</Button>
 *   <Button type="submit">Send</Button>
 */
export function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    className,
    withArrow,
  } = props;

  const classes = cn(
    baseClass,
    variantClass[variant],
    variant !== "underlined" && sizeClass[size],
    className,
  );

  const content = (
    <>
      <span>{children}</span>
      {withArrow && (
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
          →
        </span>
      )}
    </>
  );

  if ("href" in props && props.href !== undefined) {
    const { href } = props;
    const external = isExternal(href);
    const isAnchor = href.startsWith("#");

    if (external || isAnchor || href.startsWith("mailto:") || href.startsWith("tel:")) {
      const externalAttrs =
        external && !href.startsWith("mailto:") && !href.startsWith("tel:")
          ? { target: "_blank", rel: "noopener noreferrer" as const }
          : {};
      return (
        <a href={href} className={cn("group", classes)} {...externalAttrs}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={cn("group", classes)}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      disabled={props.disabled}
      className={cn("group", classes, props.disabled && "opacity-60 cursor-not-allowed")}
    >
      {content}
    </button>
  );
}
