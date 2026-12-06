"use client";

import { useRef, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface TabItem<T extends string> {
  id: T;
  label: string;
  icon?: ReactNode;
  hint?: string;
}

interface TabsProps<T extends string> {
  /** Prefix for tab/panel ids, unique per page. */
  idPrefix: string;
  items: readonly TabItem<T>[];
  value: T;
  onChange: (value: T) => void;
  label: string;
  variant?: "underline" | "pill" | "segmented" | "dark";
  className?: string;
  tabClassName?: string;
}

export const tabId = (prefix: string, id: string) => `${prefix}-tab-${id}`;
export const panelId = (prefix: string, id: string) => `${prefix}-panel-${id}`;

const variantStyles = {
  underline: {
    list: "gap-1 border-b border-line",
    tab: "relative px-3 py-2.5 text-sm font-medium text-body hover:text-navy",
    active: "text-navy after:absolute after:inset-x-2 after:-bottom-px after:h-0.5 after:rounded-full after:bg-accent",
  },
  pill: {
    list: "gap-1.5",
    tab: "rounded-btn border border-line bg-white px-3.5 py-2 text-sm font-medium text-body hover:border-line-strong hover:text-navy",
    active: "border-navy bg-navy text-white hover:border-navy hover:text-white",
  },
  segmented: {
    list: "gap-0.5 rounded-btn border border-line bg-soft p-0.5",
    tab: "rounded-[8px] px-3 py-1.5 text-xs font-semibold text-body hover:text-navy",
    active: "bg-white text-navy shadow-xs",
  },
  dark: {
    list: "gap-0.5 rounded-btn bg-white/6 p-0.5",
    tab: "rounded-[8px] px-2.5 py-1.5 text-[11px] font-semibold text-white/60 hover:text-white",
    active: "bg-white/12 text-white",
  },
} as const;

/**
 * Accessible tabs (WAI-ARIA tabs pattern): roving tabindex, arrow keys,
 * Home/End, automatic activation. Consumers render the panels using `panelId`.
 */
export function Tabs<T extends string>({
  idPrefix,
  items,
  value,
  onChange,
  label,
  variant = "underline",
  className,
  tabClassName,
}: TabsProps<T>) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const styles = variantStyles[variant];

  const focusAt = (index: number) => {
    const next = (index + items.length) % items.length;
    refs.current[next]?.focus();
    onChange(items[next].id);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys: Record<string, () => void> = {
      ArrowRight: () => focusAt(index + 1),
      ArrowDown: () => focusAt(index + 1),
      ArrowLeft: () => focusAt(index - 1),
      ArrowUp: () => focusAt(index - 1),
      Home: () => focusAt(0),
      End: () => focusAt(items.length - 1),
    };
    const action = keys[event.key];
    if (action) {
      event.preventDefault();
      action();
    }
  };

  return (
    <div role="tablist" aria-label={label} className={cn("flex", styles.list, className)}>
      {items.map((item, index) => {
        const selected = item.id === value;
        return (
          <button
            key={item.id}
            ref={(node) => {
              refs.current[index] = node;
            }}
            type="button"
            role="tab"
            id={tabId(idPrefix, item.id)}
            aria-selected={selected}
            aria-controls={panelId(idPrefix, item.id)}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(item.id)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={cn(
              "inline-flex shrink-0 items-center gap-2 transition-colors duration-200",
              styles.tab,
              selected && styles.active,
              tabClassName,
            )}
          >
            {item.icon}
            <span>{item.label}</span>
            {item.hint ? <span className="hidden text-xs font-normal opacity-70 lg:inline">{item.hint}</span> : null}
          </button>
        );
      })}
    </div>
  );
}
