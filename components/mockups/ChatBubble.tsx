import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface ChatBubbleProps {
  from: "user" | "tutor" | "interviewer" | "copilot";
  name?: string;
  avatar?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
  children: ReactNode;
}

/** Chat message used by the AI Tutor, the Copilot panel and the interviewer transcript. */
export function ChatBubble({ from, name, avatar, tone = "light", className, children }: ChatBubbleProps) {
  const mine = from === "user";
  const dark = tone === "dark";
  return (
    <div className={cn("flex items-end gap-2", mine && "flex-row-reverse", className)}>
      {avatar}
      <div className={cn("max-w-[85%]", mine && "text-right")}>
        {name ? (
          <p
            className={cn(
              "mb-1 text-[9px] font-semibold tracking-wide uppercase",
              dark ? "text-white/45" : "text-subtle",
            )}
          >
            {name}
          </p>
        ) : null}
        <div
          className={cn(
            "rounded-[12px] px-3 py-2 text-left text-[11.5px] leading-relaxed",
            mine && "rounded-br-[4px] bg-navy text-white",
            !mine && !dark && "rounded-bl-[4px] border border-line bg-white text-navy",
            !mine && dark && "rounded-bl-[4px] bg-white/8 text-white/90",
            from === "copilot" && !dark && "border-accent/25 bg-soft-cyan",
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
