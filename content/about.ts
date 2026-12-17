export const aboutIntro = [
  "I'm Uzair, an MBA candidate at Wilfrid Laurier University and a computer science graduate from Western University. I'm interested in where business, people and technology meet: how organizations make decisions, how their processes work, and how technology can make those processes better.",
  "Computer science taught me how to build systems. PulseStack AI taught me to start with the client's problem rather than the technology: translating workflow needs into products, working directly with users and coordinating development. My work with Rapid Access Pediatrics gave me firsthand experience in business operations, from spotting manual documentation bottlenecks to redesigning a fragmented administrative process.",
  "The MBA is broadening that experience with operations, analytics, strategy and management. I want to work in roles where I can connect business requirements, user needs and technical implementation.",
];

export type Capability = {
  title: string;
  text: string;
  /** Where this has been applied in deployed or real work. */
  applied?: string;
  /** Topics currently being studied, kept separate from applied experience. */
  learning?: string;
};

export const capabilities: Capability[] = [
  {
    title: "Business and process analysis",
    text: "Understanding operational workflows, gathering requirements, mapping processes and finding the bottlenecks.",
    applied: "Mapped and redesigned a clinic's referral intake across four systems.",
  },
  {
    title: "Product management and design",
    text: "User discovery, prioritization, usability, adoption and iteration.",
    applied: "Ran 12 client discovery calls that shaped a product adopted by five clinics.",
  },
  {
    title: "Data and operations",
    text: "Performance measurement, SQL, Excel, capacity planning and continuous improvement.",
    applied: "Built product analytics dashboards and used SQL Server for root-cause analysis.",
    learning: "Studying in the MBA: queuing theory, capacity planning and DMAIC, which I plan to apply in the Aura-Q pilot.",
  },
  {
    title: "Technology and AI",
    text: "Workflow automation, systems integration, practical AI applications and working closely with engineering teams.",
    applied: "Built speech-to-text and document classification tools used in clinics, and a retrieval-based teaching assistant as a capstone.",
  },
];

export const personalInterests =
  "Outside of work I'm drawn to human behaviour and decision-making: psychology, human-centered design, and how technology and society shape each other.";

export const books = [
  { title: "The Coming Wave", author: "Mustafa Suleyman" },
  { title: "The Righteous Mind", author: "Jonathan Haidt" },
  { title: "Thinking, Fast and Slow", author: "Daniel Kahneman" },
];
