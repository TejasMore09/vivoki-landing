import type { DomainId, Person } from "@/lib/types";
import { cohort, cohortReadyPct } from "./evaluation";
import { learningPath } from "./learning";
import { cast, domains } from "./persona";

/**
 * S5 For organizations: Halden Financial's admin overview at week 4.
 * Every total is derived from the department rows below, so the KPI tiles,
 * heatmap and "recommended next" list can never disagree.
 * Finance includes the FP&A cohort from Evaluate (27 / 9 / 2 of 38, 71% ready).
 */

export interface Department {
  id: string;
  name: string;
  assessed: number;
  ready: number;
  scores: Record<DomainId, number>;
}

export const departments: Department[] = [
  {
    id: "finance",
    name: "Finance",
    assessed: 120,
    ready: 78,
    scores: { foundational: 74, functional: 72, compliance: 58, security: 66 },
  },
  {
    id: "hr",
    name: "HR",
    assessed: 60,
    ready: 33,
    scores: { foundational: 68, functional: 63, compliance: 60, security: 61 },
  },
  {
    id: "engineering",
    name: "Engineering",
    assessed: 150,
    ready: 102,
    scores: { foundational: 80, functional: 76, compliance: 57, security: 72 },
  },
  {
    id: "sales",
    name: "Sales",
    assessed: 130,
    ready: 60,
    scores: { foundational: 66, functional: 64, compliance: 51, security: 59 },
  },
  {
    id: "operations",
    name: "Operations",
    assessed: 80,
    ready: 39,
    scores: { foundational: 69, functional: 65, compliance: 54, security: 64 },
  },
];

const sum = (values: number[]) => values.reduce((total, v) => total + v, 0);

export const departmentMean = (d: Department) => sum(domains.map((dom) => d.scores[dom.id])) / domains.length;
export const readyPct = (ready: number, of: number) => Math.round((ready / of) * 100);

const assessed = sum(departments.map((d) => d.assessed)); // 540
const ready = sum(departments.map((d) => d.ready)); // 312

/** Company-wide domain averages, weighted by headcount. Compliance & Ethics is the lowest. */
export const domainAverages = Object.fromEntries(
  domains.map((dom) => [dom.id, Math.round(sum(departments.map((d) => d.scores[dom.id] * d.assessed)) / assessed)]),
) as Record<DomainId, number>;

export const weakestCompanyDomain = domains.reduce((low, d) =>
  domainAverages[d.id] < domainAverages[low.id] ? d : low,
);

export const orgKpis = {
  assessed,
  ready,
  readyPct: readyPct(ready, assessed), // 58
  averageReadiness: Math.round(sum(departments.map((d) => departmentMean(d) * d.assessed)) / assessed), // 66
  simulations: 1284,
} as const;

/** The FP&A cohort inside Finance, straight from the Evaluate section's data. */
export const fpaCohort = {
  name: cohort.name,
  size: cohort.size,
  readyPct: cohortReadyPct,
  segments: cohort.segments,
} as const;

export const topGaps: { title: string; domainId: DomainId; people: number; teams: string }[] = [
  {
    title: "Pastes client or employee data into AI tools without anonymizing it",
    domainId: "compliance",
    people: 214,
    teams: "Sales, Operations, Finance",
  },
  {
    title: "Accepts AI figures without checking them against the source",
    domainId: "functional",
    people: 167,
    teams: "Sales, HR, Operations",
  },
  {
    title: "Uses AI tools IT hasn't approved for company data",
    domainId: "security",
    people: 96,
    teams: "Sales, Finance",
  },
];

const owners = {
  engineering: {
    name: "Vikram Nair",
    firstName: "Vikram",
    initials: "VN",
    role: "Engineering Manager",
    avatarClass: "bg-success",
  },
  sales: { name: "Priya Desai", firstName: "Priya", initials: "PD", role: "Head of Sales", avatarClass: "bg-warn" },
  operations: {
    name: "Arjun Bose",
    firstName: "Arjun",
    initials: "AB",
    role: "Operations Lead",
    avatarClass: "bg-accent-strong",
  },
} satisfies Record<string, Person>;

/** One learning path per team, most urgent first (lowest share ready). */
export const recommendations: { departmentId: string; path: string; domainId: DomainId; owner: Person }[] = [
  { departmentId: "sales", path: "Client data and AI tools", domainId: "compliance", owner: owners.sales },
  {
    departmentId: "operations",
    path: "Verifying AI outputs at work",
    domainId: "functional",
    owner: owners.operations,
  },
  { departmentId: "hr", path: "Fair, explainable AI screening", domainId: "compliance", owner: cast.hr },
  { departmentId: "finance", path: learningPath.title, domainId: "compliance", owner: cast.cfo },
  { departmentId: "engineering", path: "Secure AI-assisted coding", domainId: "security", owner: owners.engineering },
];

export const departmentById = Object.fromEntries(departments.map((d) => [d.id, d])) as Record<string, Department>;
