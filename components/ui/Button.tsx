import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "white" | "outlineLight" | "whatsapp";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-wide transition-all duration-200 ease-out disabled:pointer-events-none disabled:opacity-60 active:scale-[0.98] whitespace-nowrap";

const variants: Record<Variant, string> = {
  /** Gold call to action (Get a Quote). */
  primary: "bg-gold-400 text-ink shadow-gold hover:-translate-y-0.5 hover:bg-gold-500",
  /** Solid navy, for the second action next to a gold button. */
  secondary: "bg-ink text-white shadow-soft hover:-translate-y-0.5 hover:bg-electric-700",
  outline: "border border-ink/20 bg-white text-ink hover:border-ink hover:bg-ink hover:text-white",
  ghost: "text-ink hover:bg-ink/5",
  /** For use on dark backgrounds. */
  white: "bg-white text-ink hover:bg-gold-300",
  outlineLight: "border border-white/30 text-white hover:border-white hover:bg-white hover:text-ink",
  whatsapp: "bg-whatsapp text-white shadow-soft hover:-translate-y-0.5 hover:bg-whatsapp-hover",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-base",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  external?: boolean;
  onClick?: () => void;
  "aria-label"?: string;
}

export function ButtonLink({ href, children, variant, size, className, external, ...rest }: ButtonLinkProps) {
  const classes = buttonClasses(variant, size, className);
  // tel:, mailto: and external links are plain anchors.
  if (external || /^(tel:|mailto:|https?:)/.test(href)) {
    return (
      <a
        href={href}
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
        className={classes}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}
