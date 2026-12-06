import { copilotError } from "./practice";

/** S5 Evaluate: AI interview, candidate report and the organization's cohort view. */

export const interview = {
  title: "Readiness interview · Finance",
  questionNumber: 3,
  totalQuestions: 5,
  elapsed: "08:41",
  question: "Walk me through how you'd validate an AI-generated forecast before it reaches the CFO.",
  transcript: [
    "First I check which source data the copilot actually used.",
    "Then I reconcile its key figures against the ledger, line by line.",
    "If something's off, I flag it in the note rather than fix it silently, so the CFO knows the AI got it wrong.",
  ],
  competencies: [
    { label: "Verification", lineIndex: 1 },
    { label: "Judgment", lineIndex: 2 },
    { label: "Communication", lineIndex: 2 },
  ],
} as const;

export const report = {
  title: "AI Readiness Report",
  certificateId: "VIV-2026-04817",
  strengths: [
    `Catches AI errors under time pressure: flagged a ₹${copilotError.gap} Cr Copilot discrepancy in the Q3 sandbox.`,
    "Explains AI limitations clearly to non-technical stakeholders.",
  ],
  growthArea: "Data classification before using vendor AI tools.",
  recommendation: "Ready for copilot rollout in FP&A",
  /** What the same report said at the week-0 baseline. */
  baseline: {
    strengths: ["Strong grasp of how LLMs generate text and where they hallucinate."],
    growthArea: "Shares sensitive financial data with AI tools without anonymizing it first.",
    recommendation: "Assign learning path: Responsible AI for Finance",
  },
  evidence: [
    { label: "Assessment", detail: "40 questions" },
    { label: "Sandbox replay", detail: "22 min" },
    { label: "AI interview", detail: "12 min" },
  ],
} as const;

/** Organization lens. 27 + 9 + 2 = 38; 27 / 38 ≈ 71%. */
export const cohort = {
  name: "FP&A cohort",
  size: 38,
  segments: [
    { label: "Ready", count: 27, className: "bg-accent" },
    { label: "Developing", count: 9, className: "bg-[#7cc0f7]" },
    { label: "Emerging", count: 2, className: "bg-line-strong" },
  ],
} as const;

export const cohortReadyPct = Math.round((cohort.segments[0].count / cohort.size) * 100);
