import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface AppWindowProps {
  /** Text shown in the title bar, e.g. a file or app name. */
  title?: ReactNode;
  /** Right side of the title bar. */
  actions?: ReactNode;
  sidebar?: ReactNode;
  tone?: "light" | "dark";
  /** Brand-blue glow instead of the neutral window shadow, for a section's key card. */
  glow?: boolean;
  className?: string;
  bodyClassName?: string;
  children: ReactNode;
}

/**
 * Product window chrome. Mockups are decorative illustrations of the product,
 * so the whole window is presentational; sections describe it in text.
 */
export function AppWindow({
  title,
  actions,
  sidebar,
  tone = "light",
  glow = false,
  className,
  bodyClassName,
  children,
}: AppWindowProps) {
  const dark = tone === "dark";
  return (
    <div
      className={cn(
        "lift flex flex-col overflow-hidden rounded-card border",
        glow ? "shadow-glow-lg" : "shadow-window",
        dark ? "border-app-line bg-app text-white" : "border-line bg-white text-navy",
        className,
      )}
    >
      <div
        className={cn(
          "flex h-9 shrink-0 items-center gap-3 border-b px-3",
          dark ? "border-app-line bg-app" : "border-line bg-[#fbfcfe]",
        )}
      >
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-[#ff6159]/80" />
          <span className="size-2.5 rounded-full bg-[#ffbd2e]/80" />
          <span className="size-2.5 rounded-full bg-[#28c941]/80" />
        </div>
        <div
          className={cn(
            "min-w-0 flex-1 truncate text-center text-[11px] font-medium",
            dark ? "text-white/55" : "text-subtle",
          )}
        >
          {title}
        </div>
        <div className="flex min-w-11 justify-end">{actions}</div>
      </div>
      <div className="flex min-h-0 flex-1">
        {sidebar}
        <div className={cn("min-w-0 flex-1", bodyClassName)}>{children}</div>
      </div>
    </div>
  );
}
