"use client";

import { Check, FileSearch, FlaskConical, Play, Send, Sparkles } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef, type ReactNode } from "react";
import { AppWindow } from "@/components/mockups/AppWindow";
import { ChatBubble } from "@/components/mockups/ChatBubble";
import { MeterBar } from "@/components/mockups/MeterBar";
import { Chip } from "@/components/ui/Chip";
import {
  currentModule,
  learningPath,
  lessons,
  tutorCitation,
  tutorConcept,
  tutorQuickReplies,
  tutorThread,
} from "@/lib/data/learning";
import { persona } from "@/lib/data/persona";
import { cn } from "@/lib/cn";

const currentLesson = lessons.findIndex((l) => l.status === "current");

function Curriculum() {
  return (
    <div className="hidden w-[236px] shrink-0 flex-col border-r border-line bg-white md:flex lg:hidden xl:flex">
      <div className="border-b border-line px-4 py-3.5">
        <p className="text-[10px] font-bold tracking-[0.16em] text-subtle uppercase">
          Module {currentModule.week} of {learningPath.weeks}
        </p>
        <p className="mt-1 text-[13px] leading-snug font-semibold text-navy">{currentModule.title}</p>
        <div className="mt-2.5 flex items-center gap-2">
          <MeterBar value={currentModule.progress} height={4} />
          <span className="text-[11px] font-bold text-accent-strong tabular-nums">{currentModule.progress}%</span>
        </div>
      </div>
      <ul className="space-y-1 p-2">
        {lessons.map((lesson) => (
          <li
            key={lesson.code}
            className={cn(
              "flex items-start gap-2.5 rounded-[8px] px-2 py-2 text-[12px] leading-snug",
              lesson.status === "current" ? "bg-soft-cyan text-navy" : "text-body",
            )}
          >
            <span
              className={cn(
                "mt-px flex size-[18px] shrink-0 items-center justify-center rounded-full",
                lesson.status === "done" && "bg-success text-white",
                lesson.status === "current" && "bg-accent-strong text-white",
                lesson.status === "todo" && "border border-line-strong text-subtle",
              )}
            >
              {lesson.status === "done" ? <Check className="size-2.5" strokeWidth={4} aria-hidden="true" /> : null}
              {lesson.status === "current" ? <Play className="size-2 fill-current" aria-hidden="true" /> : null}
              {lesson.status === "todo" && lesson.isLab ? (
                <FlaskConical className="size-2.5" aria-hidden="true" />
              ) : null}
            </span>
            <span className="min-w-0 flex-1">
              <span className={cn("block", lesson.status === "current" && "font-semibold")}>
                <span className="text-subtle tabular-nums">{lesson.code}</span> {lesson.title}
              </span>
              <span className="mt-0.5 block text-[10.5px] text-subtle">
                {lesson.minutes} min{lesson.isLab ? " · re-runs your Q3 sandbox" : ""}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** One chat item that appears in sequence once the chat is in view. */
function Step({ index, shown, children }: { index: number; shown: boolean; children: ReactNode }) {
  return (
    <motion.div
      initial={false}
      animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
      transition={{ duration: 0.45, delay: shown ? 0.25 + index * 0.55 : 0 }}
    >
      {children}
    </motion.div>
  );
}

const tutorAvatar = (
  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-strong text-white">
    <Sparkles className="size-3" aria-hidden="true" />
  </span>
);

function TutorChat() {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useInView(ref, { once: true, margin: "0px 0px -25% 0px" });
  const [question, answer, lead] = tutorThread;

  return (
    <div ref={ref} className="flex min-w-0 flex-1 flex-col bg-[#fafbfd]">
      <div className="flex items-center gap-2.5 border-b border-line bg-white px-4 py-3">
        {tutorAvatar}
        <div className="min-w-0 leading-tight">
          <p className="text-[13px] font-bold text-navy">AI Tutor</p>
          <p className="truncate text-[11px] text-subtle">Knows your assessment and sandbox results</p>
        </div>
        {/* Where the curriculum pane doesn't fit, it collapses into this chip. */}
        <Chip tone="accent" className="ml-auto md:hidden lg:inline-flex xl:hidden">
          Module {currentModule.week} · Lesson {currentLesson + 1} of {lessons.length}
        </Chip>
      </div>

      <div className="flex-1 space-y-3.5 p-4">
        <Step index={0} shown={shown}>
          <ChatBubble from="user" name={persona.firstName}>
            {question.text}
          </ChatBubble>
        </Step>
        <Step index={1} shown={shown}>
          <ChatBubble from="tutor" name="Tutor" avatar={tutorAvatar}>
            {answer.text}
            <span className="mt-2 flex items-center gap-1.5 rounded-[6px] bg-soft px-2 py-1 text-[10.5px] font-semibold text-accent-strong">
              <FileSearch className="size-3 shrink-0" aria-hidden="true" /> {tutorCitation}
            </span>
          </ChatBubble>
        </Step>
        <Step index={2} shown={shown}>
          <ChatBubble from="tutor" avatar={tutorAvatar}>
            {lead.text}
          </ChatBubble>
        </Step>
        <Step index={3} shown={shown}>
          <div className="ml-8 rounded-[12px] border border-navy/10 bg-white p-3 shadow-xs">
            <p className="text-[10px] font-bold tracking-[0.16em] text-subtle uppercase">Concept card</p>
            <ol className="mt-2 space-y-1.5">
              {tutorConcept.map((step, i) => (
                <li key={step.label} className="flex items-center gap-2.5 rounded-[8px] bg-soft px-2.5 py-1.5">
                  <span className="flex size-[18px] shrink-0 items-center justify-center rounded-full bg-navy text-[9.5px] font-bold text-white tabular-nums">
                    {i + 1}
                  </span>
                  <span className="w-[68px] shrink-0 text-[12px] font-bold text-navy">{step.label}</span>
                  <span className="min-w-0 text-[11.5px] leading-snug text-body">{step.detail}</span>
                </li>
              ))}
            </ol>
          </div>
        </Step>
        <Step index={4} shown={shown}>
          <div className="ml-8 flex flex-wrap gap-2">
            {tutorQuickReplies.map((reply) => (
              <span
                key={reply}
                className="rounded-full border border-accent/30 bg-white px-3 py-1 text-[11.5px] font-semibold text-accent-strong"
              >
                {reply}
              </span>
            ))}
          </div>
        </Step>
      </div>

      <div className="mx-4 mb-4 flex items-center gap-2 rounded-[10px] border border-line bg-white px-3 py-2 text-[12px] text-subtle">
        Ask your tutor…
        <Send className="ml-auto size-3.5" aria-hidden="true" />
      </div>
    </div>
  );
}

export function LearnWindow({ className }: { className?: string }) {
  return (
    <AppWindow glow title={<>Vivoki Learn · {learningPath.title}</>} className={className} bodyClassName="flex">
      <Curriculum />
      <TutorChat />
    </AppWindow>
  );
}
