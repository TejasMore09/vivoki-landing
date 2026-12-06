import { Check, FlaskConical, Play, Sparkles } from "lucide-react";
import { ChatBubble } from "@/components/mockups/ChatBubble";
import { MeterBar } from "@/components/mockups/MeterBar";
import { currentModule, learningPath, lessons, tutorConcept, tutorThreadShort } from "@/lib/data/learning";
import { cn } from "@/lib/cn";

/** Hero screen 3: the personalised module and the AI Tutor referencing Ananya's sandbox result. */
export function LearnScreen({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex h-full flex-col gap-2.5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[8.5px] font-bold tracking-[0.16em] text-subtle uppercase">
            Learning path · {learningPath.title}
          </p>
          <p className="mt-0.5 font-display text-[13px] font-bold text-navy">
            Module {currentModule.week} <span className="font-semibold text-subtle">of {learningPath.weeks}</span>
          </p>
        </div>
        <span className="text-[10px] font-bold text-accent-strong tabular-nums">{currentModule.progress}%</span>
      </div>
      <MeterBar value={currentModule.progress} height={4} />

      <div className={cn("grid min-h-0 flex-1 gap-2.5", !compact && "grid-cols-[1fr_1.2fr]")}>
        {compact ? null : (
          <div className="rounded-[10px] border border-line bg-white p-2.5">
            <p className="text-[10.5px] leading-snug font-semibold text-navy">{currentModule.title}</p>
            <ul className="mt-2 space-y-1">
              {lessons.map((lesson) => (
                <li
                  key={lesson.code}
                  className={cn(
                    "flex items-center gap-1.5 rounded-[7px] px-1.5 py-1 text-[9.5px] leading-snug",
                    lesson.status === "current" ? "bg-soft-cyan font-semibold text-navy" : "text-body",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-3.5 shrink-0 items-center justify-center rounded-full",
                      lesson.status === "done" && "bg-success text-white",
                      lesson.status === "current" && "bg-accent-strong text-white",
                      lesson.status === "todo" && "border border-line-strong text-subtle",
                    )}
                  >
                    {lesson.status === "done" ? <Check className="size-2" strokeWidth={4} aria-hidden="true" /> : null}
                    {lesson.status === "current" ? <Play className="size-1.5 fill-current" aria-hidden="true" /> : null}
                    {lesson.status === "todo" && lesson.isLab ? (
                      <FlaskConical className="size-2" aria-hidden="true" />
                    ) : null}
                  </span>
                  <span className="min-w-0 flex-1 truncate">{lesson.title}</span>
                  <span className="text-[8.5px] text-subtle tabular-nums">{lesson.minutes}m</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-col gap-2 rounded-[10px] border border-line bg-soft/60 p-2.5">
          <p className="flex items-center gap-1.5 text-[9px] font-bold tracking-wide text-accent-strong uppercase">
            <span className="flex size-4 items-center justify-center rounded-full bg-accent-strong text-white">
              <Sparkles className="size-2.5" aria-hidden="true" />
            </span>
            AI Tutor
          </p>
          {tutorThreadShort.map((message) => (
            <ChatBubble key={message.text} from={message.from} className="[&_div]:text-[10px]">
              {message.text}
            </ChatBubble>
          ))}
          <div className="flex items-center gap-1">
            {tutorConcept.map((step, i) => (
              <span key={step.label} className="flex items-center gap-1">
                <span className="rounded-chip bg-navy px-1.5 py-0.5 text-[8.5px] font-semibold text-white">
                  {step.label}
                </span>
                {i < tutorConcept.length - 1 ? <span className="text-[9px] text-subtle">→</span> : null}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
