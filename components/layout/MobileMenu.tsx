"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, X } from "lucide-react";
import { useEffect, useRef, type RefObject } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { stages } from "@/lib/data/persona";
import { links, sectionLinks } from "@/lib/links";
import { cn } from "@/lib/cn";
import { Wordmark } from "./Wordmark";

/** Number and one-line hint per menu entry: the four journey steps, then the organization view. */
const menuMeta = [
  ...stages.map((s) => ({ number: s.number, verb: s.verb })),
  { number: "05", verb: "See every team at once" },
];

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  returnFocusRef: RefObject<HTMLButtonElement | null>;
  activeId: string | null;
}

/** Full-height menu sheet: focus trap, Esc to close, body scroll lock, focus returns to the toggle. */
export function MobileMenu({ open, onClose, returnFocusRef, activeId }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const returnTo = returnFocusRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusables = () => Array.from(panel?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);
    focusables()[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      returnTo?.focus();
    };
  }, [open, onClose, returnFocusRef]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="mobile-menu"
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[60] flex flex-col bg-white lg:hidden"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.22 }}
        >
          <div className="container-page flex h-[72px] shrink-0 items-center justify-between border-b border-line">
            <Wordmark withParent />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="inline-flex size-10 items-center justify-center rounded-btn border border-line text-navy hover:bg-soft"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Sections" className="container-page flex-1 overflow-y-auto py-6">
            <ol className="space-y-2">
              {sectionLinks.map((section, index) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    onClick={onClose}
                    aria-current={activeId === section.id ? "true" : undefined}
                    className={cn(
                      "flex items-center gap-4 rounded-card border px-4 py-3.5 transition-colors",
                      activeId === section.id ? "border-accent/40 bg-soft-cyan" : "border-line hover:bg-soft",
                    )}
                  >
                    <span className="font-display text-xs font-bold text-accent-strong tabular-nums">
                      {menuMeta[index].number}
                    </span>
                    <span className="flex-1">
                      <span className="block font-serif text-xl text-navy">{section.label}</span>
                      <span className="block text-sm text-body">{menuMeta[index].verb}</span>
                    </span>
                    <ArrowRight className="size-4 text-subtle" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="container-page grid shrink-0 gap-2 border-t border-line py-4">
            <ButtonLink href={links.demo} external className="w-full">
              Book a demo
            </ButtonLink>
            <ButtonLink href={links.signIn} external variant="secondary" className="w-full">
              Sign in
            </ButtonLink>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
