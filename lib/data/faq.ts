import { links } from "@/lib/links";

/** S6 FAQ. Copy is fixed; the last answer ends with a link to the demo form. */
export const faqs: { question: string; answer: string; link?: { label: string; href: string } }[] = [
  {
    question: "What does Vivoki actually measure?",
    answer:
      "Practical AI readiness, not just AI knowledge. People are assessed across four core domains (Foundational AI, Functional AI, Compliance & Ethics, and Security & Risk) using scenarios written around their actual role.",
  },
  {
    question: "How is this different from a regular AI quiz or certification?",
    answer:
      "A quiz checks what people know. Vivoki also checks what they do: in job simulations they work in realistic tools next to an AI copilot that is sometimes wrong, and an AI interviewer probes how they reason. Every score in the final report links back to that evidence.",
  },
  {
    question: "How long does the assessment take?",
    answer:
      "The readiness assessment is 40 questions and takes about 45 minutes. It's free, and it comes with a verified certificate.",
  },
  {
    question: "What happens after someone is assessed?",
    answer:
      "Their gaps turn into a personalized learning path, with an AI tutor that teaches using their own assessment and simulation results. They can then prove progress through simulations and an AI interview, and their readiness report updates.",
  },
  {
    question: "How can my organization get started?",
    answer:
      "Book a demo and we'll walk you through assessing a team, reading the organization view, and rolling out learning where it's needed most.",
    link: { label: "Book a demo", href: links.demo },
  },
];
