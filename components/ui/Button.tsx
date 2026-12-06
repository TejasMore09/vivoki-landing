import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "inverse" | "outline-inverse";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-navy text-white shadow-btn hover:bg-navy-hover",
  secondary: "bg-white text-navy border border-line-strong shadow-xs hover:bg-soft hover:border-subtle",
  inverse: "bg-white text-navy shadow-btn hover:bg-soft",
  "outline-inverse": "border border-white/30 text-white hover:bg-white/10 hover:border-white/50",
};

const sizes: Record<Size, string> = {
  md: "h-10 px-4 text-sm gap-2",
  lg: "h-12 px-6 text-[15px] gap-2.5",
};

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: Variant;
  size?: Size;
  /** Opens in a new tab with safe rel attributes. */
  external?: boolean;
  children: ReactNode;
}

/** Link styled as a button. Every CTA on the page points somewhere real. */
export function ButtonLink({
  href,
  variant = "primary",
  size = "lg",
  external = false,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={cn(
        "group inline-flex items-center justify-center rounded-btn font-semibold whitespace-nowrap transition-[background-color,border-color,transform] duration-200 hover:-translate-y-px active:translate-y-0",
        variants[variant],
        sizes[size],
        className,
      )}
      {...rest}
    >
      {children}
    </a>
  );
}
