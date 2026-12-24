// Links only where the CV has them. Client projects are private: no links.
import { profile } from "./profile";

export type Project = {
  name: string;
  kind: "Personal project" | "Client project · private";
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
      "RAG built without LangChain, with hybrid search measured on a 78-question evaluation set.",
      "Verified citations in a pdf.js viewer; Docker images and CI/CD to Render and Vercel.",
    ],
    links: [
      { label: "Live demo", href: profile.links.veloxLive },
      { label: "GitHub", href: profile.links.veloxRepo },
    ],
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
    name: "Course booking platform",
    kind: "Client project · private",
    desc: "Course-booking platform with a quiz builder, analytics dashboards and online payments.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Stripe",
      "GoCardless",
      "FreeAgent",
      "AWS EC2",
    ],
    facts: [
      "Four role-based portals: Admin, Staff, Parent and Student; terms auto-generate weekly live class slots.",
      "Online payments via Stripe and GoCardless with FreeAgent invoices; parents can pay in full or in three instalments, checked in an admin payment-verification table.",
    ],
    links: [],
  },
  {
    name: "Legal case management platform",
    kind: "Client project · private",
    desc: "A role-based case management portal for a legal firm, with real-time case chat and deadline reminders.",
    stack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Socket.IO",
    ],
    facts: [
      "Built the WhatsApp-style chat from scratch: a group chat is created for each case, with read receipts and transaction-safe message sends.",
      "Built the admin dashboard and a reminder module that alerts users before case deadlines.",
    ],
    links: [],
  },
];
