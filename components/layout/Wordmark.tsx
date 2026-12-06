import Image from "next/image";
import { cn } from "@/lib/cn";

interface WordmarkProps {
  tone?: "light" | "dark";
  /** Show "by IWIL Ignite" with the parent logo. */
  withParent?: boolean;
  size?: "sm" | "md";
  className?: string;
}

/**
 * Vivoki has no logo file, so the brand is a typeset wordmark (Sora 700),
 * followed by the real IWIL Ignite logo as the parent brand.
 */
export function Wordmark({ tone = "light", withParent = false, size = "md", className }: WordmarkProps) {
  const dark = tone === "dark";
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "font-display font-bold tracking-[-0.03em]",
          size === "md" ? "text-[22px]" : "text-base",
          dark ? "text-white" : "text-navy",
        )}
      >
        Vivoki
        <span className="text-accent">.</span>
      </span>
      {withParent ? (
        <>
          <span aria-hidden="true" className={cn("h-5 w-px", dark ? "bg-white/20" : "bg-line-strong")} />
          <span className={cn("text-[11px] font-medium", dark ? "text-white/60" : "text-subtle")}>by</span>
          <Image
            src="/brand/iwil-ignite-logo.png"
            alt="IWIL Ignite"
            width={86}
            height={27}
            className="h-[27px] w-[86px] rounded-[3px]"
          />
        </>
      ) : null}
    </span>
  );
}
