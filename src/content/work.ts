// Source of truth: public/Sanoj_S_CV.pdf. Links only where the CV has them.
import { profile } from "./profile";

export type Project = {
  name: string;
  kind: "Personal project" | "Client project";
  desc: string;
  stack: string[];
  facts: string[];
  /** Empty for private client work. */
  links: { label: string; href: string }[];
};

export const work = {
  label: "04 / Selected work",
  // The gold full stop is added by the heading component.
  heading: "Selected work",
  intro:
    "From verified-citation AI to e-commerce and client platforms, built and shipped end to end.",
};

export const projects: Project[] = [
  {
    name: "Velox",
    kind: "Personal project",
    desc: "Document Q&A with verified citations: every quote is checked against its source.",
    stack: [
      "Next.js",
      "TypeScript",
      "Express",
      "MongoDB",
      "Redis",
      "BullMQ",
      "Qdrant",
      "Gemini",
      "Docker",
      "GitHub Actions",
    ],
    facts: [
      "RAG pipeline built without LangChain, with answers streamed over SSE.",
      "Split-view pdf.js viewer that highlights the exact passage, including inside tables.",
    ],
    links: [{ label: "GitHub", href: profile.links.veloxRepo }],
  },
  {
    name: "Mirni",
    kind: "Personal project",
    desc: "Full-stack e-commerce platform with a storefront, admin dashboard and REST API.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Cloudinary",
    ],
    facts: [
      "User, admin and super-admin roles on a Clean Architecture backend.",
      "Cart, wishlist, review and order flows, plus UPI/bank payment verification.",
    ],
    links: [
      {
        label: "GitHub: Store",
        href: "https://github.com/SanojS31/ecommerce_user",
      },
      {
        label: "Admin",
        href: "https://github.com/SanojS31/ecommerce_admin_frontend",
      },
      {
        label: "API",
        href: "https://github.com/SanojS31/Ecommerce_Backend",
      },
    ],
  },
  {
    name: "Course booking",
    kind: "Client project",
    desc: "Course-booking platform with a quiz builder, analytics dashboards and online payments.",
    stack: ["Stripe", "GoCardless", "FreeAgent"],
    facts: [
      "Four role-based portals: Admin, Staff, Parent and Student.",
      "Term-based scheduling that auto-generates weekly live class slots.",
    ],
    links: [],
  },
];
