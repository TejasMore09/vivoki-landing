import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Accent, SectionHeader } from "@/components/ui/SectionHeader";
import { links } from "@/lib/links";
import { RecapStrip } from "./RecapStrip";

export function FinalCta() {
  return (
    <section id="get-started" aria-labelledby="cta-title" className="relative isolate overflow-hidden bg-navy">
      {/* Soft blue glow + faint dot grid; static backgrounds, nothing animates here. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_55%_at_50%_0%,rgb(22_143_240/0.28),transparent_70%)]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-dots-dark" />

      <div className="container-page py-20 sm:py-24 lg:py-28">
        <SectionHeader
          id="cta-title"
          tone="dark"
          eyebrow="One connected platform"
          title={
            <>
              Make AI readiness <Accent>measurable, and real.</Accent>
            </>
          }
          subline="See how Vivoki takes your teams from baseline to verified, on one platform."
        />

        <Reveal className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <ButtonLink href={links.demo} external variant="inverse">
            Book a demo
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </ButtonLink>
          <ButtonLink href={links.assessment} external variant="outline-inverse">
            Take the free assessment
          </ButtonLink>
        </Reveal>
        <p className="mt-4 text-center text-[13px] text-white/50">
          40 questions · about 45 min · free · verified certificate
        </p>

        <div className="mx-auto mt-14 max-w-[1000px] sm:mt-16">
          <RecapStrip />
        </div>
      </div>
    </section>
  );
}
