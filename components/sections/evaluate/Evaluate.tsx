import { Reveal } from "@/components/motion/Reveal";
import { Accent, SectionHeader } from "@/components/ui/SectionHeader";
import { interview } from "@/lib/data/evaluation";
import { persona } from "@/lib/data/persona";
import { CandidateReport } from "./CandidateReport";
import { CohortCard } from "./CohortCard";
import { InterviewerPanel } from "./InterviewerPanel";

export function Evaluate() {
  return (
    <section
      id="evaluate"
      aria-labelledby="evaluate-title"
      className="relative isolate border-t border-line bg-soft-deep"
    >
      {/* Soft highlight at the top of the deeper tint; a static background. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(60%_100%_at_50%_0%,rgb(255_255_255/0.75),transparent)]"
      />
      <div className="container-page py-20 sm:py-24 lg:py-28">
        <SectionHeader
          id="evaluate-title"
          eyebrow="04 · Intelligent Evaluation"
          title={
            <>
              Prove readiness with <Accent>evidence, not guesswork.</Accent>
            </>
          }
          subline="An AI interviewer probes how people reason. The report ties every score back to what they actually did, and rolls up into a view of the whole team."
        />

        <p className="sr-only">
          In the AI interview, {persona.name} is asked: {interview.question} She answers:{" "}
          {interview.transcript.join(" ")} The interviewer records{" "}
          {interview.competencies.map((c) => c.label).join(", ")}.
        </p>

        {/* DOM order is the story order (interview → report → team); on desktop the report spans both rows. */}
        <div className="mx-auto mt-12 grid max-w-[1120px] grid-cols-[minmax(0,1fr)] gap-6 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:grid-rows-[1fr_auto] lg:gap-8">
          <Reveal className="flex min-w-0">
            <InterviewerPanel className="w-full" />
          </Reveal>
          <Reveal delay={0.05} className="flex min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <CandidateReport className="w-full" />
          </Reveal>
          <Reveal delay={0.1} className="min-w-0 lg:col-start-1">
            <CohortCard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
