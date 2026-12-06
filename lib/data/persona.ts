import type { Band, Domain, DomainId, Person, Stage } from "@/lib/types";

/**
 * The narrative spine of the page. Every section imports from here so the
 * 62 → 81 story can never drift between sections.
 */

export const company = {
  name: "Halden Financial",
  blurb: "Mid-size financial services firm, ~2,400 employees, rolling out an AI copilot to finance teams.",
} as const;

export const persona: Person = {
  name: "Ananya Rao",
  firstName: "Ananya",
  initials: "AR",
  role: "Senior Financial Analyst",
  team: "FP&A",
  avatarClass: "bg-accent-strong",
};

export const cast = {
  cfo: { name: "Rohan Mehta", firstName: "Rohan", initials: "RM", role: "CFO", avatarClass: "bg-navy" },
  hr: {
    name: "Meera Pillai",
    firstName: "Meera",
    initials: "MP",
    role: "HR Business Partner",
    avatarClass: "bg-[#7c5cd6]",
  },
  engineer: {
    name: "Karan Shah",
    firstName: "Karan",
    initials: "KS",
    role: "Backend Engineer",
    avatarClass: "bg-success",
  },
} satisfies Record<string, Person>;

/** The four capability domains Vivoki measures (names as used on vivoki.ai). */
export const domains: Domain[] = [
  { id: "foundational", label: "Foundational AI", short: "Foundational", week0: 74, week4: 83 },
  { id: "functional", label: "Functional AI", short: "Functional", week0: 68, week4: 85 },
  { id: "compliance", label: "Compliance & Ethics", short: "Compliance", week0: 48, week4: 80 },
  { id: "security", label: "Security & Risk", short: "Security", week0: 58, week4: 76 },
];

export const domainById = Object.fromEntries(domains.map((d) => [d.id, d])) as Record<DomainId, Domain>;

export function bandFor(score: number): Band {
  if (score >= 85) return "Advanced";
  if (score >= 70) return "Proficient";
  if (score >= 50) return "Developing";
  return "Emerging";
}

/** Band cut-offs on the 0–100 readiness scale, matching `bandFor`. */
export const bands: { label: Band; from: number; to: number }[] = [
  { label: "Emerging", from: 0, to: 50 },
  { label: "Developing", from: 50, to: 70 },
  { label: "Proficient", from: 70, to: 85 },
  { label: "Advanced", from: 85, to: 100 },
];

const mean = (values: number[]) => Math.round(values.reduce((sum, v) => sum + v, 0) / values.length);

/** Readiness index = mean of the four domain scores. 62 at week 0, 81 at week 4. */
export const readiness = {
  week0: mean(domains.map((d) => d.week0)),
  week4: mean(domains.map((d) => d.week4)),
  cohortRank: "Top 22% of cohort",
} as const;

export const readinessDelta = readiness.week4 - readiness.week0;

/** The weakest domain at week 0 drives the learning path. */
export const weakestDomain = domains.reduce((low, d) => (d.week0 < low.week0 ? d : low));

export const stages: { id: Stage; label: string; number: string; verb: string }[] = [
  { id: "assess", label: "Assess", number: "01", verb: "Measure readiness" },
  { id: "practice", label: "Practice", number: "02", verb: "Do the real work" },
  { id: "learn", label: "Learn", number: "03", verb: "Close the gaps" },
  { id: "evaluate", label: "Evaluate", number: "04", verb: "Verify with evidence" },
];
