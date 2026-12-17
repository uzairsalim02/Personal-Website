import type { ExperienceEntry } from "./types";

// Dates and the Rapid Access Pediatrics title are pending confirmation;
// see the notes in README.md before publishing.

export const currentExperience: ExperienceEntry[] = [
  {
    role: "Founder",
    organization: "PulseStack AI",
    period: "May 2025 – Present",
    focus: "Product and technology: discovering requirements, building AI-enabled workflow products and supporting adoption across clients.",
    bullets: [
      "Founded and developed AI-enabled workflow products, including Aura-Chart (documentation assistance) and Aura-Triage (document processing and administrative workflow integration).",
      "Conducted 12 client discovery calls with physicians and clinic staff, translating their needs into product features that supported adoption across five clinics.",
      "Designed configurable AI workflows and third-party API integrations to fit different client requirements and existing business systems.",
      "Coordinated product, engineering and sales activities, balancing development priorities with customer feedback and go-to-market planning.",
      "Built product analytics dashboards tracking feature usage and session duration to guide prioritization.",
      "Designed cloud infrastructure around data residency, encryption and vendor data protection requirements.",
    ],
    related: [
      { label: "Aura-Chart case study", href: "/projects/aura-chart" },
      { label: "Aura-Triage case study", href: "/projects/aura-triage" },
    ],
  },
  {
    role: "Operations & Process Improvement Analyst",
    organization: "Rapid Access Pediatrics",
    period: "May 2025 – August 2026",
    focus: "Clinic operations: two technology-enabled improvement initiatives, with outcomes measured within the clinic.",
    bullets: [
      "Reduced daily documentation time by 1–2 hours per physician by identifying manual charting as a bottleneck and redesigning the workflow around AI-assisted transcription and note generation.",
      "Achieved AI scribe adoption by all eight practitioners by standardizing generated notes around existing physician templates and preserving established clinical workflows.",
      "Redesigned referral intake by integrating four previously disconnected systems for fax retrieval, patient communication, registration and EMR record management, at a clinic receiving about 50 faxes and 25 referrals a day.",
      "Reduced manual data entry by 25% through automated classification, information extraction and synchronization across administrative systems.",
      "Standardized referral prioritization and task tracking in a centralized workflow, improving visibility and coordination.",
    ],
    related: [
      { label: "Documentation workflow", href: "/projects/aura-chart" },
      { label: "Referral workflow", href: "/projects/aura-triage" },
    ],
  },
  {
    role: "Software Engineer Intern",
    organization: "AudienceView",
    period: "September 2023 – August 2024",
    location: "Toronto, Ontario",
    bullets: [
      "Worked with product and engineering teams to scope requirements and deliver 15+ features across 10 product releases for an enterprise ticketing platform.",
      "Migrated 1,000+ work items from Jira to Azure DevOps, redesigning the sprint planning and issue tracking workflows adopted across the engineering team.",
      "Investigated a payment processing failure in SQL Server, traced it to an incorrect configuration flag and enabled the engineering team to ship a fix.",
      "Reduced manual QA effort by 30% and shortened feedback cycles by 50% by building automated unit, integration and regression test suites.",
    ],
  },
];

export const earlierExperience: ExperienceEntry[] = [
  {
    role: "Developer Team Lead",
    organization: "Western Developer's Society",
    period: "October 2022 – April 2023",
    bullets: [
      "Led a developer team building a website for a local London, Ontario business, coordinating requirements, weekly meetings and deadlines.",
      "Managed the shared GitHub repository, reviewed pull requests and supported teammates during development.",
    ],
  },
  {
    role: "Research Assistant",
    organization: "Durham College AI Hub",
    period: "June 2022 – September 2022",
    bullets: [
      "Contributed to the Brantford Bot project by mapping user journeys and communicating UX requirements between the clinic stakeholder and developers.",
      "Ran structured user acceptance testing, documenting issues in Excel to support defect resolution.",
    ],
  },
];
