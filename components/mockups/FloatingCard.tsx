import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface FloatingCardProps {
  /** Brand-blue glow; "lg" is the stronger one used for payoff cards. */
  glow?: boolean | "lg";
  tone?: "light" | "dark";
  className?: string;
  children: ReactNode;
}

/** Small card that floats over a product window. */
export function FloatingCard({ glow = false, tone = "light", className, children }: FloatingCardProps) {
  return (
    <div
      className={cn(
        "lift rounded-card border p-3",
        tone === "dark"
          ? "border-accent/50 bg-linear-to-b from-[#15234a] to-[#0d1630] text-white"
          : "border-line bg-white/95 text-navy backdrop-blur-sm",
        glow === "lg" ? "shadow-glow-lg" : glow ? "shadow-glow" : "shadow-card",
        className,
      )}
    >
      {children}
    </div>
  );
}
