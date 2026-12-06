import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface FloatingCardProps {
  glow?: boolean;
  tone?: "light" | "dark";
  className?: string;
  children: ReactNode;
}

/** Small card that floats over a product window. */
export function FloatingCard({ glow = false, tone = "light", className, children }: FloatingCardProps) {
  return (
    <div
      className={cn(
        "rounded-card border p-3",
        tone === "dark"
          ? "border-accent/50 bg-linear-to-b from-[#15234a] to-[#0d1630] text-white"
          : "border-line bg-white/95 text-navy backdrop-blur-sm",
        glow ? "shadow-glow" : "shadow-card",
        className,
      )}
    >
      {children}
    </div>
  );
}
