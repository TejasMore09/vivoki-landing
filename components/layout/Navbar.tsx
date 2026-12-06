"use client";

import { motion } from "motion/react";
import { Menu } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { useActiveSection } from "@/hooks/useActiveSection";
import { links, sectionLinks } from "@/lib/links";
import { cn } from "@/lib/cn";
import { MobileMenu } from "./MobileMenu";
import { Wordmark } from "./Wordmark";

const sectionIds = sectionLinks.map((s) => s.id);

export function Navbar() {
  const active = useActiveSection(sectionIds);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <a
        href="#top"
        className="sr-only rounded-btn bg-navy px-4 py-2.5 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60]"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-50 border-b border-line/70 bg-white/85 backdrop-blur-md">
        <nav aria-label="Main" className="container-page flex h-[72px] items-center justify-between gap-6">
          <a href="#top" className="shrink-0 rounded-btn" aria-label="Vivoki by IWIL Ignite, back to top">
            <Wordmark withParent className="hidden sm:inline-flex" />
            <Wordmark className="sm:hidden" />
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {sectionLinks.map((section) => {
              const isActive = active === section.id;
              return (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "relative block rounded-btn px-3.5 py-2 text-sm font-medium transition-colors duration-200",
                      isActive ? "text-navy" : "text-body hover:text-navy",
                    )}
                  >
                    {section.label}
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-3.5 -bottom-[17px] h-0.5 rounded-full bg-accent"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-2 lg:flex">
            <a
              href={links.signIn}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-btn px-3 py-2 text-sm font-medium text-navy transition-colors hover:bg-soft"
            >
              Sign in
            </a>
            <ButtonLink href={links.demo} external size="md">
              Book a demo
            </ButtonLink>
          </div>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Open menu"
            className="inline-flex size-10 items-center justify-center rounded-btn border border-line text-navy transition-colors hover:bg-soft lg:hidden"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </nav>
      </header>
      {/* Rendered outside the header: its backdrop-filter would otherwise trap the fixed sheet. */}
      <MobileMenu open={open} onClose={close} returnFocusRef={toggleRef} activeId={active} />
    </>
  );
}
