/** Every external destination in one place. All point at the live vivoki.ai. */
export const links = {
  demo: "https://vivoki.ai/#demo-form",
  assessment: "https://vivoki.ai/login?mode=signup",
  signIn: "https://vivoki.ai/login",
  organizations: "https://vivoki.ai/organization",
  home: "https://vivoki.ai",
} as const;

/** In-page section anchors: the four journey steps, then the organization view. Used by the nav and the footer. */
export const sectionLinks = [
  { id: "assess", label: "Assess" },
  { id: "practice", label: "Practice" },
  { id: "learn", label: "Learn" },
  { id: "evaluate", label: "Evaluate" },
  { id: "organizations", label: "Organizations" },
] as const;

export type SectionId = (typeof sectionLinks)[number]["id"];
