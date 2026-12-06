import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ChipTone = "neutral" | "accent" | "success" | "warn" | "danger" | "navy" | "dark";

const tones: Record<ChipTone, string> = {
  neutral: "bg-soft text-body border-line",
  accent: "bg-soft-cyan text-accent-strong border-accent/20",
  success: "bg-success-soft text-success border-success/20",
  warn: "bg-warn-soft text-warn border-warn/25",
  danger: "bg-danger-soft text-danger border-danger/20",
  navy: "bg-navy text-white border-navy",
  dark: "bg-white/8 text-white/80 border-white/10",
};

interface ChipProps {
  tone?: ChipTone;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}

/** Small status label used inside mockups. */
export function Chip({ tone = "neutral", icon, className, children }: ChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-chip border px-1.5 py-0.5 text-[10px] leading-tight font-semibold whitespace-nowrap",
        tones[tone],
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}
