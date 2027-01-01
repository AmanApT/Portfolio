import type { LucideIcon } from "lucide-react";
import { ChartColumn, FileText, Sparkles } from "lucide-react";

/** Everything the site says about Aman: change it here, not in the components. */
export const SITE = {
  url: "https://aman.credhill.in",
  name: "Aman Pathak",
  role: "Senior software engineer",
  title: "Aman Pathak, senior software engineer: distributed systems and AI agents",
  description:
    "Aman Pathak is a senior software engineer at Nuvoretail and the founder of CredHill. Backend services, distributed systems and LLM agents.",
  email: "amanpathak.connect@gmail.com",
  github: "https://github.com/AmanApT",
  linkedin: "https://www.linkedin.com/in/aman-pathak-original/",
  twitter: "https://x.com/Aman__Ap",
  credhill: "https://credhill.in",
};

export const NAV = [
  { label: "Experience", href: "/#experience" },
  { label: "CredHill", href: "/#credhill" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
];

/** The day he joined GitHub, which his profile shows, and the day ChatGPT came out. */
export const JOINED_GITHUB = {
  date: "2021-09-10",
  chatgpt: "2022-11-30",
  href: "https://github.com/AmanApT?tab=overview&from=2021-09-01&to=2021-09-30",
};

/** The names a reader looks for first, each with the layer of the stack it opens. */
export const HERO_TECH = [
  ["Kafka", "queues"],
  ["Redis", "queues"],
  ["Python", "languages"],
  ["FastAPI", "services"],
  ["NestJS", "services"],
  ["TypeScript", "languages"],
  ["Kubernetes", "cloud"],
  ["GCP", "cloud"],
  ["AWS", "cloud"],
  ["Claude", "agents"],
  ["Gemini", "agents"],
];

/** Each system: how it works, what it is made of, and what came of it where there is a number for it. */
export const NUVORETAIL: { name: string; how: string; stack: string[]; result?: string; note?: string }[] = [
  {
    name: "Campaign optimiser",
    how: "Rule engines act on past performance while LLM agents read each campaign and recommend the next change. A person approves, and the service pushes it to Amazon.",
    stack: ["Rule engines", "LLM agents", "Human approval"],
    result: "90%",
    note: "of manual decisions automated",
  },
  {
    name: "Ads and DSP automation",
    how: "Creates campaigns and manages budgets, bids, dayparting, placements and targeting from end to end.",
    stack: ["Amazon Ads", "Amazon DSP"],
  },
  {
    name: "Content studio",
    how: "An agent crawls and scores live listings and studies competitors and search terms. Claude and Gemini write the copy, A+ content and images, which go live once approved.",
    stack: ["Crawling", "Claude", "Gemini"],
    result: "1 week to 1 day",
    note: "to get a listing ready",
  },
  {
    name: "Onboarding and purchase orders",
    how: "Microservices that onboard QComm accounts with nobody typing, and a cloud app that took purchase orders out of Excel.",
    stack: ["Python", "NestJS", "Microservices", "GCP"],
    result: "60% faster",
    note: "order processing, with 80% fewer tracking errors",
  },
  {
    name: "Identity and access",
    how: "Multi-tenant sign-in with Google and Microsoft, Amazon Wallet, and permissions that follow the hierarchy of agencies and their brands.",
    stack: ["FastAPI", "NestJS", "React", "TypeScript", "RBAC"],
  },
];

export interface Row {
  when: string;
  title: string;
  where?: string;
  href?: string;
  text: string;
}

export const EARLIER_ROLES: Row[] = [
  {
    when: "April to July 2024",
    title: "React developer intern",
    where: "iDesign.Market",
    href: "https://idesign.market",
    text: "Built a minutes-of-meeting tool with drafting, editing, sharing, attachments and PDF downloads. It made collaboration 40% more efficient and cut admin work by 25%. Fewer API calls and simpler state took 1.2 seconds off the app’s loading time.",
  },
  {
    when: "Late 2023",
    title: "Software developer intern",
    where: "Shivam Projection",
    text: "Built an admin panel that cut the time to approve a client’s request by 40%, and more than ten REST APIs in Express for sign-in, event listings and email notifications.",
  },
  {
    when: "From November 2022",
    title: "Freelance web developer",
    text: "Designed and built websites for more than five clients.",
  },
];

export const CREDHILL_FEATURES: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: FileText,
    title: "GST worked out for you",
    text: "Tax invoices, quotations and proformas with CGST, SGST, IGST and HSN/SAC codes filled in, built for up to 10,000 invoices a month.",
  },
  {
    icon: Sparkles,
    title: "An invoice from one sentence",
    text: "Say the sale in English or Hinglish. CredHill matches the client and the items, and drafts the invoice for you to check before it’s saved.",
  },
  {
    icon: ChartColumn,
    title: "Who owes what",
    text: "Clients, stock and payments in one place, with dashboards for what is paid, what is late and what each client brings in.",
  },
];

/** The stack from the screen down. The first eight tools of a layer are also written on its slab, so keep those short. */
export const STACK = [
  {
    key: "screens",
    name: "Screens",
    does: "What people see and press.",
    tools: ["React", "Next.js", "Redux", "TypeScript"],
  },
  {
    key: "services",
    name: "Services",
    does: "The APIs behind the screens, and who is allowed to call them.",
    tools: ["FastAPI", "NestJS", "Node.js", "Express", "REST APIs", "RBAC", "Auth", "Microservices"],
  },
  {
    key: "agents",
    name: "AI agents",
    does: "Models that use tools, work from real data, and wait for a person’s yes.",
    tools: ["Claude", "Gemini", "RAG", "MCP", "Tool use", "Multi-agent", "Workflows", "Prompts", "Skill design", "AI content generation", "AI image generation"],
  },
  {
    key: "queues",
    name: "Queues and cache",
    does: "Work that can wait, retry, and carry on when a worker dies.",
    tools: ["Kafka", "Redis", "Celery", "BullMQ"],
  },
  {
    key: "data",
    name: "Data",
    does: "Where it’s kept, and where the questions get answered.",
    tools: ["MongoDB", "Convex", "BigQuery", "Firebase"],
  },
  {
    key: "cloud",
    name: "Cloud",
    does: "Where it runs, and how it gets there.",
    tools: ["AWS", "GCP", "Docker", "Kubernetes", "Cloud Run", "Selenium", "GitHub Actions"],
  },
  {
    key: "languages",
    name: "Languages",
    does: "What all of it is written in.",
    tools: ["Python", "TypeScript", "JavaScript", "SQL", "Java", "C"],
  },
];

export const DEGREE = {
  gpa: 8.5,
  title: "B.Tech. in Computer Science",
  where: "United College of Engineering and Research",
  when: "2021 to 2025",
};
export const COURSEWORK = ["Data structures and algorithms", "Object-oriented programming", "Databases", "Computer networks", "Web development"];
