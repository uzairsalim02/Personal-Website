export const aboutIntro = [
  "I'm Uzair, an MBA candidate at Wilfrid Laurier University and a computer science graduate from Western University. I'm interested in where business, people and technology meet: how organizations make decisions, how their processes work, and how technology can make those processes better.",
  "Most of my practical experience is in operations and process improvement. At Rapid Access Pediatrics I identified manual documentation as a bottleneck, redesigned a referral intake process spread across four disconnected systems, and measured the results within the clinic. Before that, as a software engineer intern at AudienceView, I worked with product and engineering teams to scope and deliver features for an enterprise ticketing platform.",
  "Alongside that work, I co-founded PulseStack AI as a part-time venture. It taught me to start with the customer's problem rather than the technology: running discovery calls, writing product requirements, designing solutions and supporting adoption across five clinics. My computer science background helps me work closely with engineers and judge what is practical to build.",
  "The MBA is broadening that experience with operations, analytics, strategy and management. I'm pursuing roles at the intersection of business and technology, where I can connect business requirements, user needs and technical implementation.",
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
