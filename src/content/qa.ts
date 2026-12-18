// Scripted answers for the "Ask about Sanoj" chat. Source of truth: the CV.
import { profile } from "./profile";

export type Source = {
  label: string;
  /** "#id" scrolls to a section of this page; anything else opens a new tab. */
  href: string;
};

export type QA = {
  question: string;
  /** [1] cites the first entry in sources, [2] the second, and so on. */
  answer: string;
  sources: Source[];
};

export const qa: QA[] = [
  {
    question: "What has Sanoj built?",
    answer:
      "Velox, a document Q&A app that checks every quote against its source [1], and Mirni, a full-stack e-commerce platform [2]. For clients, he has worked on course-booking and legal case management platforms [3].",
    sources: [
      { label: "Inside Velox", href: "#velox" },
      { label: "Selected work", href: "#work" },
      { label: "Experience: Geekstack", href: "#experience" },
    ],
  },
  {
    question: "What's his tech stack?",
    answer:
      "TypeScript, React and Next.js on the front end, with Node.js, Express and MongoDB behind it [1]. For AI features he uses RAG, embeddings, Qdrant and the Gemini API [1], and you can see them at work in Velox [2].",
    sources: [
      { label: "Skills", href: "#skills" },
      { label: "Inside Velox", href: "#velox" },
    ],
  },
  {
    question: "Where has he worked?",
    answer:
      "Most recently at Winpro FX, as a full stack developer on a forex trading platform [1]. Before that he spent a year at Geekstack building client platforms [1], and earlier worked as a LIMS Operator at TÜV SÜD [2].",
    sources: [
      { label: "Experience", href: "#experience" },
      { label: "CV (PDF)", href: profile.links.resume },
    ],
  },
  {
    question: "Is he open to roles?",
    answer:
      "Yes, he is open to full-stack roles [1]. The quickest way to reach him is a message on LinkedIn [2], or an email using the button in the contact section [1].",
    sources: [
      { label: "Contact", href: "#contact" },
      { label: "LinkedIn", href: profile.links.linkedin },
    ],
  },
];
