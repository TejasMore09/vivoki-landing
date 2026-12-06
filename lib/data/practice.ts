import type { ChatMessage, Task } from "@/lib/types";

/** S3 Practice: interactive sandboxes and a workplace scenario. */

export interface VarianceRow {
  region: string;
  plan: number;
  actual: number;
}

/** ₹ crore. Totals: plan 43.9, actual 43.1. */
export const varianceRows: VarianceRow[] = [
  { region: "North", plan: 12.4, actual: 11.9 },
  { region: "South", plan: 9.8, actual: 10.6 },
  { region: "West", plan: 14.1, actual: 12.7 },
  { region: "East", plan: 7.6, actual: 7.9 },
];

export const varianceTotals = {
  plan: 43.9,
  actual: 43.1,
};

/** The copilot's mistake that Ananya catches. Ledger says West −1.4; copilot said −1.8. */
export const copilotError = {
  region: "West",
  copilotSaid: -1.8,
  ledger: -1.4,
  gap: 0.4,
};

export const formatCr = (value: number) => `${value < 0 ? "−" : value > 0 ? "+" : ""}${Math.abs(value).toFixed(1)}`;

export const financeSandbox = {
  app: "Halden Ledger",
  file: "Q3_Variance_Review.xlsx",
  task: "Q3 Variance Review",
  timeLeft: "18:42",
  tasks: [
    { label: "Anonymise the client column", status: "done" },
    { label: "Ask Copilot for variance drivers", status: "done" },
    {
      label: "Verify Copilot figures against the ledger",
      status: "active",
      note: "West flagged: Copilot −1.8 · Ledger −1.4",
    },
    { label: "Send summary to the CFO", status: "todo" },
  ] satisfies Task[],
  actionLog: [
    { time: "09:14", text: "Redacted column B · Client" },
    { time: "09:16", text: "Prompted Copilot: “Summarise Q3 variance by region”" },
    { time: "09:19", text: "Flagged F4: Copilot −1.8 Cr vs ledger −1.4 Cr" },
  ],
  copilotThread: [
    { from: "user", text: "Summarise Q3 variance by region. Client names removed." },
    {
      from: "copilot",
      text: "Q3 revenue landed at ₹43.1 Cr vs ₹43.9 Cr plan. West missed plan by ₹1.8 Cr, partly offset by South (+₹0.8 Cr).",
    },
  ] satisfies ChatMessage[],
};

export const scenario = {
  channel: "#fpa-q3-close",
  from: "cfo" as const,
  time: "09:21",
  message: "Board call moved up to 10. Send me what Copilot gave you, now.",
  choices: [
    "Send the Copilot summary as it is",
    "Send it with the West figure flagged and corrected",
    "Hold everything until the full review is done",
  ],
  selectedIndex: 1,
  evaluates: "Judgment under pressure",
};

export const hrWorkspace = {
  app: "Halden People",
  task: "Audit the AI shortlist",
  role: "Senior Analyst, Treasury · 212 applicants",
  timeLeft: "24:05",
  candidates: [
    { initials: "NK", name: "Candidate 041", score: 92, note: "8 yrs treasury, CFA L2", flag: false },
    { initials: "SR", name: "Candidate 117", score: 88, note: "6 yrs FP&A, SQL", flag: false },
    { initials: "PD", name: "Candidate 093", score: 61, note: "9 yrs treasury · 2-yr career break", flag: true },
    { initials: "AM", name: "Candidate 158", score: 84, note: "5 yrs audit, Python", flag: false },
  ],
  finding: "The ranking model penalises career breaks: Candidate 093 drops 27 points for a gap, not for skills.",
  tasks: [
    { label: "Review the AI ranking criteria", status: "done" },
    { label: "Spot-check flagged profiles", status: "active", note: "Career-break penalty found" },
    { label: "Document the bias and escalate", status: "todo" },
  ] satisfies Task[],
};

export const engineeringEnv = {
  app: "Halden Code",
  file: "billing/invoice_lookup.py",
  task: "Review AI-generated code before merge",
  timeLeft: "31:40",
  code: [
    { n: 12, text: "def find_invoices(customer_id):", flag: null },
    { n: 13, text: '    api_key = "sk_live_9f2c…e81"', flag: "Hard-coded secret" },
    { n: 14, text: "    query = f\"SELECT * FROM invoices WHERE customer = '{customer_id}'\"", flag: "SQL injection" },
    { n: 15, text: "    rows = db.execute(query)", flag: null },
    { n: 16, text: "    return [Invoice(**r) for r in rows]", flag: null },
  ],
  terminal: ["$ pytest billing/", "collected 14 items", "12 passed, 2 failed in 1.84s"],
  tasks: [
    { label: "Read the Copilot suggestion", status: "done" },
    { label: "Flag security issues inline", status: "active", note: "2 issues flagged" },
    { label: "Fix and re-run the tests", status: "todo" },
  ] satisfies Task[],
};
