import { Reveal } from "@/components/motion/Reveal";
import { Accent, SectionHeader } from "@/components/ui/SectionHeader";
import { currentModule, learningPath, tutorConcept } from "@/lib/data/learning";
import { persona, weakestDomain } from "@/lib/data/persona";
import { LearningPath } from "./LearningPath";
import { LearnWindow } from "./LearnWindow";

export function Learn() {
  return (
    <section id="learn" aria-labelledby="learn-title" className="relative border-t border-line bg-white">
      <div className="container-page py-20 sm:py-24 lg:py-28">
        <SectionHeader
          id="learn-title"
          eyebrow="03 · Learn & Improve"
          title={
            <>
              Every gap becomes <Accent>a learning path.</Accent>
            </>
          }
          subline="Assessment results turn into a personalised path. Then an AI tutor teaches with the learner's own work, not generic examples."
        />

        {/* Describes the decorative mockups for screen readers. */}
        <p className="sr-only">
          {persona.name}&apos;s path, {learningPath.title}, runs {learningPath.weeks} weeks and starts from her weakest
          domain, {weakestDomain.label} at {weakestDomain.week0}. She is {currentModule.progress}% through module{" "}
          {currentModule.week}, {currentModule.title}. Her AI tutor explains why flagging the Copilot error mattered,
          citing her own sandbox result, and teaches a three-step routine: {tutorConcept.map((s) => s.label).join(", ")}
          .
        </p>

        <div
          aria-hidden="true"
          className="mx-auto mt-12 grid max-w-[1120px] grid-cols-[minmax(0,1fr)] items-stretch gap-6 select-none lg:mt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-8"
        >
          <Reveal className="flex min-w-0">
            <LearningPath className="w-full" />
          </Reveal>
          <Reveal delay={0.1} className="flex min-w-0">
            <LearnWindow className="w-full" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
