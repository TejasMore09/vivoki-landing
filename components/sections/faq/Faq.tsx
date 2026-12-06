"use client";

import { ArrowRight, Plus } from "lucide-react";
import { useId, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Accent, SectionHeader } from "@/components/ui/SectionHeader";
import { faqs } from "@/lib/data/faq";
import { cn } from "@/lib/cn";

/**
 * Accordion (WAI-ARIA pattern): each question is a button in a heading that
 * controls its answer region. Items open independently; the first starts open.
 */
export function Faq() {
  const baseId = useId();
  const [open, setOpen] = useState<ReadonlySet<number>>(() => new Set([0]));

  const toggle = (index: number) =>
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });

  return (
    <section id="faq" aria-labelledby="faq-title" className="relative border-t border-line bg-soft">
      <div className="container-page grid gap-10 py-20 sm:py-24 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16 lg:py-28">
        <SectionHeader
          id="faq-title"
          eyebrow="FAQ"
          align="left"
          className="mx-auto text-center lg:sticky lg:top-28 lg:mx-0 lg:self-start lg:text-left"
          title={
            <>
              Questions, <Accent>answered.</Accent>
            </>
          }
        />

        <Reveal className="mx-auto w-full max-w-3xl">
          <ul className="space-y-3">
            {faqs.map((item, i) => {
              const isOpen = open.has(i);
              const buttonId = `${baseId}-q${i}`;
              const panelId = `${baseId}-a${i}`;
              return (
                <li
                  key={item.question}
                  className={cn(
                    "rounded-card border bg-white transition-[border-color,box-shadow] duration-300",
                    isOpen ? "border-accent/30 shadow-card" : "border-line",
                  )}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(i)}
                      className="flex w-full items-center gap-4 rounded-card px-5 py-4 text-left sm:px-6 sm:py-5"
                    >
                      <span className="flex-1 text-[15px] font-semibold text-navy sm:text-base">{item.question}</span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "flex size-7 shrink-0 items-center justify-center rounded-full border transition-[transform,background-color,border-color] duration-300",
                          isOpen
                            ? "rotate-45 border-accent/30 bg-soft-cyan text-accent-strong"
                            : "border-line text-navy",
                        )}
                      >
                        <Plus className="size-4" />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="px-5 pb-5 sm:px-6 sm:pb-6"
                  >
                    <div className="motion-safe:animate-[rise_0.4s_var(--ease-out-soft)_both]">
                      <p className="max-w-[62ch] text-[15px] leading-relaxed text-body">{item.answer}</p>
                      {item.link ? (
                        <a
                          href={item.link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center gap-1.5 rounded-btn text-[15px] font-semibold text-accent-strong transition-colors hover:text-navy"
                        >
                          {item.link.label} <ArrowRight className="size-4" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
