import type { ChatMessage, Lesson, LearningModule } from "@/lib/types";
import { copilotError } from "./practice";

/** S4 Learn: a personalised path built from the week-0 gaps. */

export const learningPath = {
  title: "Responsible AI for Finance",
  weeks: 4,
  source: "Built from your assessment",
  modules: [
    {
      title: "Data privacy in AI prompts",
      domainId: "compliance",
      status: "complete",
      progress: 100,
      week: 1,
      lessons: 4,
    },
    {
      title: "Verifying AI outputs against source data",
      domainId: "compliance",
      status: "in-progress",
      progress: 60,
      week: 2,
      lessons: 4,
    },
    {
      title: "Prompt patterns for variance analysis",
      domainId: "functional",
      status: "next",
      progress: 0,
      week: 3,
      lessons: 5,
    },
    {
      title: "Securing financial data in AI tools",
      domainId: "security",
      status: "locked",
      progress: 0,
      week: 4,
      lessons: 4,
    },
  ] satisfies LearningModule[],
};

export const currentModule = learningPath.modules[1];

export const lessons: Lesson[] = [
  { code: "2.1", title: "Why LLMs make confident errors", minutes: 6, status: "done" },
  { code: "2.2", title: "Reconciling AI figures with the ledger", minutes: 9, status: "current" },
  { code: "2.3", title: "Writing an AI-use caveat", minutes: 7, status: "todo" },
  { code: "2.4", title: "Practice lab: Q3 variance re-run", minutes: 15, status: "todo", isLab: true },
];

export const tutorThread: ChatMessage[] = [
  { from: "user", text: "Why was flagging the West figure better than just fixing it quietly?" },
  {
    from: "tutor",
    text: `Because your CFO needs to know the Copilot output was wrong, not only get the right number. In your Q3 task you caught a ₹${copilotError.gap} Cr gap. A visible flag tells the next reader to check AI figures too.`,
  },
  { from: "tutor", text: "Let's practice writing that caveat. Three steps:" },
];

/** Shorter exchange for the hero's compact Learn screen. */
export const tutorThreadShort: ChatMessage[] = [
  { from: "user", text: "Why flag the West figure instead of fixing it quietly?" },
  {
    from: "tutor",
    text: `So the CFO knows Copilot was wrong. You caught a ₹${copilotError.gap} Cr gap. Let's turn it into a caveat.`,
  },
];

export const tutorConcept = [
  { label: "Verify", detail: "Check AI figures against the source" },
  { label: "Annotate", detail: "Mark what was wrong and the fix" },
  { label: "Escalate", detail: "Tell the reader before they rely on it" },
] as const;

/** The tutor grounds its answers in the learner's own sandbox evidence. */
export const tutorCitation = `From your Q3 sandbox · ₹${copilotError.gap} Cr error caught`;

export const tutorQuickReplies = ["Show an example", "Quiz me"] as const;
