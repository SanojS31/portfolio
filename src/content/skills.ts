// Source of truth: public/Sanoj_S_CV.pdf. Only list skills that appear there.
import {
  siCloudinary,
  siDocker,
  siExpress,
  siGit,
  siGithubactions,
  siGoogleappsscript,
  siGooglegemini,
  siJavascript,
  siJsonwebtokens,
  siLaravel,
  siLinux,
  siMongodb,
  siMongoose,
  siMysql,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siPinia,
  siPm2,
  siPostman,
  siQdrant,
  siReact,
  siReactquery,
  siRedis,
  siRedux,
  siRender,
  siShopify,
  siSocketdotio,
  siStripe,
  siTailwindcss,
  siTypescript,
  siVercel,
  siVitest,
  siVuedotjs,
  type SimpleIcon,
} from "simple-icons";

export type Skill = {
  name: string;
  /** Listed under "Exposure" in the CV: labelled as such on its tile. */
  exposure?: boolean;
} & (
  | { icon: SimpleIcon; monogram?: never }
  // No Simple Icons entry: initials are shown instead.
  | { icon?: never; monogram: string }
);

export type SkillGroup = { title: string; note?: string; skills: Skill[] };

export const skillsIntro =
  "The stack behind my client work, Velox and Mirni.";

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    skills: [
      { name: "JavaScript", icon: siJavascript },
      { name: "TypeScript", icon: siTypescript },
      { name: "React", icon: siReact },
      { name: "Next.js", icon: siNextdotjs },
      { name: "Redux Toolkit", icon: siRedux },
      { name: "RTK Query", monogram: "RQ" },
      { name: "TanStack Query", icon: siReactquery },
      { name: "Tailwind CSS", icon: siTailwindcss },
      { name: "Vue.js", icon: siVuedotjs, exposure: true },
      { name: "Pinia", icon: siPinia, exposure: true },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", icon: siNodedotjs },
      { name: "Express", icon: siExpress },
      { name: "REST APIs", monogram: "RA" },
      { name: "JWT", icon: siJsonwebtokens },
      { name: "RBAC", monogram: "RBAC" },
      { name: "Socket.io", icon: siSocketdotio },
      { name: "Laravel", icon: siLaravel, exposure: true },
    ],
  },
  {
    title: "Data & AI",
    skills: [
      { name: "MongoDB", icon: siMongodb },
      { name: "Mongoose", icon: siMongoose },
      { name: "MySQL", icon: siMysql },
      { name: "Redis", icon: siRedis },
      { name: "BullMQ", monogram: "BMQ" },
      { name: "Qdrant", icon: siQdrant },
      { name: "RAG", monogram: "RAG" },
      { name: "Embeddings", monogram: "E" },
      { name: "Gemini API", icon: siGooglegemini },
    ],
  },
  {
    title: "Cloud & DevOps",
    note: "AWS: EC2, S3, Route 53, Amplify, Load Balancer, Auto Scaling",
    skills: [
      { name: "AWS", monogram: "AWS" },
      { name: "Docker", icon: siDocker },
      { name: "GitHub Actions", icon: siGithubactions },
      { name: "Nginx", icon: siNginx },
      { name: "PM2", icon: siPm2 },
      { name: "Vercel", icon: siVercel },
      { name: "Render", icon: siRender },
      { name: "Linux", icon: siLinux },
      { name: "Git", icon: siGit },
    ],
  },
  {
    title: "Integrations & Tools",
    skills: [
      { name: "Stripe", icon: siStripe },
      { name: "GoCardless", monogram: "GC" },
      { name: "FreeAgent", monogram: "FA" },
      { name: "Nodemailer", monogram: "N" },
      { name: "Cloudinary", icon: siCloudinary },
      { name: "Vitest", icon: siVitest },
      { name: "Supertest", monogram: "S" },
      { name: "Postman", icon: siPostman },
      { name: "Google Apps Script", icon: siGoogleappsscript },
      { name: "Shopify (Liquid)", icon: siShopify, exposure: true },
    ],
  },
];
