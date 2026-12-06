import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface SidebarItem {
  id: string;
  label: string;
  icon: ReactNode;
}

interface AppSidebarProps {
  items: readonly SidebarItem[];
  activeId: string;
  footer?: ReactNode;
  className?: string;
}

/** Dark product sidebar (#0A1128), as in the current Vivoki dashboard. */
export function AppSidebar({ items, activeId, footer, className }: AppSidebarProps) {
  return (
    <div
      className={cn(
        "flex w-[148px] shrink-0 flex-col justify-between border-r border-app-line bg-app p-2.5",
        className,
      )}
    >
      <div>
        <div className="flex items-center gap-2 px-1.5 pt-0.5 pb-3">
          <span className="flex size-6 items-center justify-center rounded-[7px] bg-accent-strong font-serif text-sm text-white italic">
            V
          </span>
          <span className="leading-none">
            <span className="block font-display text-[12px] font-bold text-white">Vivoki</span>
            <span className="mt-0.5 block text-[7.5px] font-bold tracking-[0.12em] text-[#7cc0f7] uppercase">
              Skill intelligence
            </span>
          </span>
        </div>
        <p className="px-1.5 pb-1.5 text-[8px] font-bold tracking-[0.18em] text-white/60 uppercase">Workspace</p>
        <ul className="space-y-0.5">
          {items.map((item) => {
            const active = item.id === activeId;
            return (
              <li
                key={item.id}
                className={cn(
                  "flex items-center gap-2 rounded-[8px] border px-2 py-1.5 text-[11px] font-medium transition-colors duration-300",
                  active ? "border-[#3b82f6]/50 bg-[#1e3a8a]/50 text-white" : "border-transparent text-white/55",
                )}
              >
                <span className={cn("[&_svg]:size-3.5", active ? "text-[#7cc0f7]" : "text-white/60")}>{item.icon}</span>
                {item.label}
              </li>
            );
          })}
        </ul>
      </div>
      {footer}
    </div>
  );
}
