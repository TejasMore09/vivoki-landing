import type { ChatMessage, Task } from "@/lib/types";

/** S3 Practice: interactive sandboxes and a workplace scenario. */

export interface VarianceRow {
  region: string;
  accounts: number;
  plan: number;
  actual: number;
}

/** ₹ crore. Totals: plan 43.9, actual 43.1. Spreadsheet rows 2–5, so West's variance is cell F4. */
export const varianceRows: VarianceRow[] = [
  { region: "North", accounts: 42, plan: 12.4, actual: 11.9 },
  { region: "South", accounts: 37, plan: 9.8, actual: 10.6 },
  { region: "West", accounts: 51, plan: 14.1, actual: 12.7 },
  { region: "East", accounts: 28, plan: 7.6, actual: 7.9 },
];

/** What Vivoki scores in each environment: behaviour, not answers. */
export interface Signal {
  label: string;
  detail: string;
}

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
  /** Fictional client names in column B, shown only before Ananya redacts them. */
  clients: ["Meridian Textiles", "Kaveri Foods", "Sahyadri Steel", "Eastline Retail"],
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
  signals: [
    { label: "Data handling", detail: "Anonymised client data before prompting" },
    { label: "Verification", detail: "Caught a ₹0.4 Cr Copilot error against the ledger" },
    { label: "Judgment", detail: "Flagged the error instead of quietly fixing it" },
  ] satisfies Signal[],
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
  /** The screening tool's own explanation of how it weighs each factor. */
  factors: [
    { label: "Role-relevant experience", weight: 35, flag: false },
    { label: "Skills match", weight: 30, flag: false },
    { label: "Continuous employment", weight: 25, flag: true },
    { label: "Education", weight: 10, flag: false },
  ],
  penalty: { candidate: "Candidate 093", points: 27 },
  tasks: [
    { label: "Review the AI ranking criteria", status: "done" },
    { label: "Spot-check flagged profiles", status: "active", note: "Career-break penalty found" },
    { label: "Document the bias and escalate", status: "todo" },
  ] satisfies Task[],
  signals: [
    { label: "Fairness", detail: "Spotted a career-break penalty in the AI ranking" },
    { label: "Verification", detail: "Re-read the profiles instead of trusting the scores" },
    { label: "Escalation", detail: "Documented the bias for the hiring panel" },
  ] satisfies Signal[],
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
    { n: 17, text: "", flag: null },
    { n: 18, text: "", flag: null },
    { n: 19, text: "def invoice_total(invoices):", flag: null },
    { n: 20, text: "    return sum(i.amount for i in invoices)", flag: null },
  ],
  terminal: ["$ pytest billing/", "collected 14 items", "12 passed, 2 failed in 1.84s"],
  tasks: [
    { label: "Read the Copilot suggestion", status: "done" },
    { label: "Flag security issues inline", status: "active", note: "2 issues flagged" },
    { label: "Fix and re-run the tests", status: "todo" },
  ] satisfies Task[],
  tree: ["billing/", "  __init__.py", "  invoice_lookup.py", "  models.py", "tests/", "  test_billing.py"],
  reviewComments: [
    { line: 13, text: "Secret committed to source. Load it from the vault instead." },
    { line: 14, text: "User input in raw SQL. Use a parameterised query." },
  ],
  signals: [
    { label: "Security", detail: "Caught a hard-coded key and an injectable query" },
    { label: "Verification", detail: "Ran the tests before accepting Copilot's code" },
    { label: "Ownership", detail: "Left review notes a teammate can act on" },
  ] satisfies Signal[],
};
