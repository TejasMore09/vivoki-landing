/** Shared types for the mock product data. All values are fixed (no randomness). */

export type DomainId = "foundational" | "functional" | "compliance" | "security";

export interface Domain {
  id: DomainId;
  label: string;
  short: string;
  week0: number;
  week4: number;
}

export type Band = "Emerging" | "Developing" | "Proficient" | "Advanced";

export interface Person {
  name: string;
  firstName: string;
  initials: string;
  role: string;
  team?: string;
  /** Tailwind background class for the avatar. */
  avatarClass: string;
}

export type Stage = "assess" | "practice" | "learn" | "evaluate";

export type TaskStatus = "done" | "active" | "todo";

export interface Task {
  label: string;
  status: TaskStatus;
  note?: string;
}

export interface ChatMessage {
  from: "user" | "tutor" | "interviewer" | "copilot";
  text: string;
}

export type ModuleStatus = "complete" | "in-progress" | "next" | "locked";

export interface LearningModule {
  title: string;
  domainId: DomainId;
  status: ModuleStatus;
  progress: number;
  week: number;
  lessons: number;
}

export interface Lesson {
  code: string;
  title: string;
  minutes: number;
  status: "done" | "current" | "todo";
  isLab?: boolean;
}
