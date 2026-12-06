/** S2 Assess: the assessment Ananya takes at week 0. */

export const assessment = {
  title: "AI Readiness Diagnostic · Finance",
  totalQuestions: 40,
  durationLabel: "about 45 min",
  timeLeft: "27:12",
  answered: 13,
  question: {
    number: 14,
    domainId: "compliance" as const,
    type: "Workplace scenario",
    prompt:
      "Your CFO needs a Q3 variance summary within the hour. The fastest route is pasting the client-level revenue export into the company's AI copilot. What do you do first?",
    options: [
      "Paste the full export and ask the copilot for a summary",
      "Remove client identifiers and aggregate by region, then prompt",
      "Skip AI entirely and write the summary by hand",
      "Ask the copilot whether the data is safe to paste",
    ],
    selectedIndex: 1,
  },
  /** Week-0 result of the data-privacy items that exposed the gap. */
  privacyItems: { missed: 3, total: 5 },
  feedbackPreview: {
    strength: "Strong grasp of how LLMs generate text and where they hallucinate.",
    gap: "Shares sensitive financial data with AI tools without anonymising it first.",
    recommendation: "Data privacy in AI prompts",
  },
} as const;
