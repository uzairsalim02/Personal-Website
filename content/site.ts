import type { EducationEntry, Metric } from "./types";

export const site = {
  name: "Uzair Salim",
  url: "https://uzairsalim.vercel.app",
  defaultTitle: "Uzair Salim | Business, Product & Technology",
  description:
    "Uzair Salim is an MBA (Co-op) candidate at Wilfrid Laurier University with a computer science background, turning business problems into practical technology solutions.",
  ogImage: "/profile.png",
};

export const links = {
  linkedin: "https://www.linkedin.com/in/uzair-salim-515b50230/",
  github: "https://github.com/uzairsalim02",
  pulsestack: "https://pulsestack.ai/",
  // Add a public, professional email here once approved; the contact
  // sections show it automatically when it is set.
  email: "" as string,
};

export const nav = [
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/projects" },
  { label: "Experience", href: "/experience" },
];

export const hero = {
  headline: "Turning business problems into practical technology solutions.",
  intro:
    "I'm an MBA candidate at Wilfrid Laurier University with a background in computer science, product development and process improvement. I like understanding how organizations work, finding where they can work better, and turning those opportunities into solutions people actually use.",
  credentials: [
    "MBA (Co-op) Candidate, Laurier",
    "BSc Computer Science, Western",
    "Product development & process improvement",
  ],
};

/** The four-step story the site is organized around. */
export const method = [
  { title: "Understand the problem", text: "Talk to the people doing the work and map how it really happens." },
  { title: "Design the solution", text: "Turn requirements into a workflow that fits existing systems." },
  { title: "Deliver it", text: "Build, iterate with users and support adoption." },
  { title: "Measure the impact", text: "Track outcomes against a clear baseline and scope." },
];

/** Homepage evidence. Each figure carries its scope; do not combine them. */
export const selectedImpact: Metric[] = [
  {
    value: "5 clinics",
    label: "adopted PulseStack AI's documentation product",
    scope: "PulseStack AI, across clients",
  },
  {
    value: "1–2 hours",
    label: "of documentation time saved per physician, per day",
    scope: "Rapid Access Pediatrics",
  },
  {
    value: "25%",
    label: "less manual data entry in the referral workflow",
    scope: "Rapid Access Pediatrics",
  },
];

export const education: EducationEntry[] = [
  {
    institution: "Wilfrid Laurier University",
    school: "Lazaridis School of Business & Economics",
    credential: "Master of Business Administration, Co-op",
    period: "September 2026 – Present",
    location: "Waterloo, Ontario",
  },
  {
    institution: "Western University",
    credential: "Bachelor of Science in Computer Science, Minor in Software Engineering",
    period: "Completed May 2025",
    location: "London, Ontario",
  },
];

export const contact = {
  heading: "Let's connect",
  text: "I'm looking for an MBA co-op in 2027 and open to conversations about business analysis, product, operations and technology-enabled process improvement. LinkedIn is the best way to reach me.",
};
