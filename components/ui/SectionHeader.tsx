import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** The brand's signature: one italic blue phrase inside a navy serif headline. */
export function Accent({ children }: { children: ReactNode }) {
  return <em className="font-serif text-accent italic">{children}</em>;
}

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  subline?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  id?: string;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subline,
  align = "center",
  tone = "light",
  id,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <p
        className={cn(
          "text-[11px] font-bold tracking-[0.25em] uppercase sm:text-xs",
          tone === "dark" ? "text-[#7cc0f7]" : "text-accent-strong",
        )}
      >
        {eyebrow}
      </p>
      <h2
        id={id}
        className={cn(
          "mt-4 font-serif text-[34px] leading-[1.1] tracking-[-0.02em] text-balance sm:text-[44px]",
          tone === "dark" ? "text-white" : "text-navy",
        )}
      >
        {title}
      </h2>
      {subline ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed text-pretty sm:text-lg",
            tone === "dark" ? "text-white/70" : "text-body",
          )}
        >
          {subline}
        </p>
      ) : null}
    </div>
  );
}
