import type { ExternalLink, Project } from "./types";

// The four primary case studies, in display order. Metrics carry their
// scope; keep clinic-specific results tied to Rapid Access Pediatrics.
// Demo links only render when `verified` is true.

export const projects: Project[] = [
  {
    slug: "aura-chart",
    title: "Aura-Chart",
    subtitle: "AI documentation and process automation",
    summary:
      "Reducing time spent on clinical documentation by generating notes that match existing physician workflows.",
    problemShort: "Physicians lost hours each day to documentation, and generic AI notes didn't match how clinics already write.",
    status: { label: "Deployed · Multiple clinics", tone: "live" },
    context: "Built through PulseStack AI",
    role: "Customer discovery, product requirements and solution design",
    cardSignal: { value: "5 clinics", label: "adopted PulseStack AI's documentation product" },
    overview:
      "Aura-Chart is a lightweight AI scribe that drafts encounter notes in the format a clinic already uses. I led customer discovery, turned physician documentation patterns into product requirements and configurable templates, and supported adoption. It is now used in multiple clinics.",
    problem: [
      "Physicians spent a significant part of each day documenting patient encounters by hand, often reconstructing notes after the visit.",
      "Off-the-shelf AI notes didn't reliably follow each clinic's established format and documentation requirements. Physicians had to rewrite them, which made adoption difficult and cancelled out much of the time saved.",
    ],
    approach: [
      "Gathered feedback from physicians on where documentation time actually went and what a usable draft looked like to them.",
      "Studied existing documentation examples to understand each clinic's structure, wording and required sections.",
      "Translated those patterns into configurable prompts and templates, so one product could adapt to different clinics.",
      "Kept the existing workflow intact: notes still end up in the clinic's own EMR, so physicians didn't have to adopt a new documentation process.",
    ],
    solution: {
      intro:
        "A browser-based scribe that captures information during the encounter, so the note doesn't have to be reconstructed afterwards.",
      features: [
        "Captures encounter information and transcribes speech during the visit.",
        "Generates a structured draft note that follows the clinic's established template.",
        "Lets the physician review and edit the draft, then transfer it into their existing EMR.",
      ],
      note: "Aura-Chart assists the clinician. The physician reviews every draft and transfers it themselves; the tool does not replace professional review or enter clinical decisions on its own.",
    },
    diagram: {
      kind: "before-after",
      before: {
        title: "Before",
        steps: [
          { label: "Consultation", actor: "Physician" },
          { label: "Note typed manually or reconstructed afterwards", actor: "Physician" },
          { label: "Documentation entered in EMR", actor: "Physician" },
        ],
      },
      after: {
        title: "After",
        steps: [
          { label: "Consultation with encounter capture", actor: "Physician + tool" },
          { label: "Transcription and draft note in clinic template", actor: "Aura-Chart" },
          { label: "Review, edit and transfer into EMR", actor: "Physician" },
        ],
      },
    },
    impact: {
      metrics: [
        {
          value: "1–2 hours",
          label: "of documentation time saved per physician, per day",
          scope: "Reported at Rapid Access Pediatrics",
        },
        {
          value: "8 of 8",
          label: "practitioners adopted the AI scribe",
          scope: "Rapid Access Pediatrics",
        },
        {
          value: "5 clinics",
          label: "adopted the documentation product, following 12 client discovery calls",
          scope: "PulseStack AI, across clients",
        },
      ],
      note: "The first two figures are specific to Rapid Access Pediatrics. The five-clinic figure is product-level adoption across PulseStack AI clients.",
    },
    technical: {
      items: [
        "React-based browser extension for capture and review",
        "Python / FastAPI services",
        "Speech-to-text (Deepgram)",
        "LLM-powered note drafting with configurable prompts and templates",
        "Cloud deployment",
      ],
      note: "Infrastructure was designed around data residency and encryption requirements. Configuration details are intentionally not published here.",
    },
    capabilities: [
      "Product discovery",
      "Process automation",
      "Standardization",
      "Change management",
      "Bottleneck reduction",
    ],
    demo: {
      label: "Watch the Aura-Chart demo",
      href: "https://drive.google.com/file/d/1YRGE_xnhfZMSDSA-nV-yOXilLrsRDBe6/view?usp=drive_link",
      // Set to true after confirming the video is public, current and shows no patient information.
      verified: false,
    },
  },
  {
    slug: "aura-triage",
    title: "Aura-Triage",
    subtitle: "Referral and administrative workflow integration",
    summary:
      "Consolidating a fragmented referral and registration process into an integrated administrative workflow.",
    problemShort: "Referral intake was split across four disconnected systems, with staff retyping the same information between them.",
    status: { label: "Deployed · Rapid Access Pediatrics", tone: "live" },
    context: "Built through PulseStack AI",
    role: "Workflow analysis, solution design and delivery",
    cardSignal: { value: "25%", label: "less manual data entry at Rapid Access Pediatrics" },
    overview:
      "Aura-Triage connects the systems a clinic uses to receive, register and record referrals into one coordinated workflow. It is deployed at Rapid Access Pediatrics, where I mapped the existing process and designed its replacement.",
    problem: [
      "Referral intake ran across four disconnected systems: one for fax retrieval, one for patient communication, one for intake and registration forms, and the EMR for record management.",
      "Administrative staff switched between them constantly, classified documents by hand and re-entered the same information in several places. At roughly 50 faxes and 25 referrals a day, that duplication added up, and there was little shared visibility into which referrals were still outstanding.",
    ],
    approach: [
      "Mapped the end-to-end referral workflow, from a fax arriving to a completed record in the EMR.",
      "Identified where data was entered more than once and where work changed hands manually.",
      "Designed a centralized workflow that connects the existing systems instead of replacing them.",
      "Kept staff in control of review and exceptions, so automation handled repetitive steps and people handled judgement calls.",
    ],
    solution: {
      intro:
        "A workflow tool that brings the separate steps of referral intake into one place.",
      features: [
        "Fax and document retrieval into a central intake queue.",
        "AI-assisted document classification and information extraction, reviewed by staff.",
        "Patient communication and registration handled from the same workflow.",
        "Integration with record management, so information isn't retyped into the EMR.",
        "Centralized task prioritization and tracking for outstanding referrals.",
      ],
      note: "Staff still review classifications and handle exceptions. Patient contact, record updates and clinical decisions are not fully autonomous.",
    },
    diagram: {
      kind: "before-after",
      before: {
        title: "Before: four separate systems",
        steps: [
          { label: "Fax inbox", actor: "Fax system" },
          { label: "Manual review and classification", actor: "Staff" },
          { label: "Patient contacted in a separate tool", actor: "Staff" },
          { label: "Registration forms in a separate tool", actor: "Staff" },
          { label: "Same details re-entered in EMR", actor: "Staff" },
        ],
      },
      after: {
        title: "After: one coordinated workflow",
        steps: [
          { label: "Faxes retrieved into central intake", actor: "Aura-Triage" },
          { label: "Documents classified and key details extracted", actor: "Aura-Triage + staff review" },
          { label: "Registration and patient communication from one task", actor: "Staff" },
          { label: "Records updated through integration", actor: "Aura-Triage + staff for exceptions" },
          { label: "Prioritized, tracked task list", actor: "Shared view" },
        ],
      },
    },
    impact: {
      metrics: [
        {
          value: "4 → 1",
          label: "separate system activities consolidated into one coordinated workflow",
          scope: "Rapid Access Pediatrics",
        },
        {
          value: "25%",
          label: "reduction in manual data entry",
          scope: "Rapid Access Pediatrics",
        },
        {
          value: "~50 / ~25",
          label: "faxes and referrals received per day",
          scope: "Clinic workload, for scale",
        },
      ],
      points: [
        "Standardized prioritization and task tracking gave staff better visibility into outstanding referrals and handoffs.",
      ],
      note: "Daily volumes describe the clinic's workload, not a count of documents processed automatically.",
    },
    technical: {
      items: [
        "AI document classification and structured extraction",
        "System and API integrations across fax, communication, registration and record management",
        "Task management and prioritization",
      ],
    },
    capabilities: [
      "Business process redesign",
      "Workflow integration",
      "Waste elimination",
      "Information flow",
      "Operational visibility",
    ],
  },
  {
    slug: "aura-q",
    title: "Aura-Q",
    subtitle: "Patient flow and resource utilization",
    summary:
      "Designing a more efficient patient rooming process and preparing to measure its performance in a planned pilot.",
    problemShort: "Without shared visibility of rooms and providers, staff coordinate rooming by hand, which leads to waiting and idle rooms.",
    status: { label: "Pre-pilot · In development", tone: "progress" },
    period: "October 2026 – Present",
    context: "Outpatient clinic workflow",
    role: "Process mapping, stakeholder discovery and coordinating a cross-functional development team",
    cardSignal: { value: "4 KPIs", label: "defined for the planned pilot, not yet measured" },
    overview:
      "Aura-Q is a waiting room and rooming application for outpatient clinics. It is in development and approaching a pilot; no results have been measured yet.",
    problem: [
      "Outpatient staff have to coordinate patient calling, room assignment, provider availability and room turnover at the same time, mostly by hand.",
      "Without a shared view of which rooms are ready and which providers are free, that coordination can cause unnecessary movement, longer waits, rooms sitting idle and assignment errors.",
    ],
    approach: [
      "Mapped the patient journey from check-in through waiting, rooming, consultation and room turnover.",
      "Worked with clinic stakeholders to understand pain points and prioritize room allocation, patient communication and workflow exceptions.",
      "Designed for the pilot clinic's roughly eight examination rooms, while keeping the application flexible enough for any number of rooms.",
      "Coordinated a cross-functional development team through design and build.",
    ],
    solution: {
      intro: "A waiting room management application built around a shared operational dashboard.",
      features: [
        "Shared dashboard showing room availability and status.",
        "Room status controls and patient-to-room assignment.",
        "Patient calling when a room is ready.",
        "Pull-based flow: a room signals it is ready before the next patient is called, instead of patients being pushed into a queue for rooms.",
        "Standardized room states, with error-proofing that prevents invalid or conflicting assignments.",
      ],
      note: "Aura-Q is still in development. The features above describe the design going into the pilot.",
    },
    diagram: {
      kind: "flows",
      flows: [
        {
          title: "Patient journey",
          steps: [
            { label: "Check-in" },
            { label: "Waiting" },
            { label: "Called when a room is ready" },
            { label: "Consultation" },
            { label: "Room released" },
          ],
        },
        {
          title: "Room states",
          steps: [
            { label: "Available" },
            { label: "Occupied" },
            { label: "Needs cleaning" },
          ],
          loopLabel: "Returns to Available once cleaned",
        },
      ],
      note: "Only an available room can receive a patient, which prevents double assignments.",
    },
    impact: {
      planned: {
        intro:
          "No baseline or post-pilot figures exist yet. We plan to evaluate the pilot using DMAIC:",
        method: [
          { step: "Define", description: "Set the problem and the pilot's scope." },
          { step: "Measure", description: "Establish baseline measures before the change." },
          { step: "Analyze", description: "Identify where patients and rooms wait." },
          { step: "Improve", description: "Run the redesigned workflow in the pilot clinic." },
          { step: "Control", description: "Compare outcomes and keep the controls that work." },
        ],
        kpis: [
          "Patient waiting time",
          "Patient throughput",
          "Examination room turnover time",
          "Room and provider utilization",
        ],
        framework:
          "Queuing and capacity planning give the analysis its structure: waiting time depends on how patient arrivals, consultation times and available rooms and providers interact, and it rises quickly as utilization approaches capacity.",
      },
    },
    capabilities: [
      "Value stream and process mapping",
      "Capacity management",
      "Visual management",
      "Pull-based workflow",
      "Error-proofing",
      "Stakeholder discovery",
      "Continuous improvement",
    ],
  },
  {
    slug: "ai-teaching-assistant",
    title: "Virtual AI Teaching Assistant",
    subtitle: "Grounded learning support",
    summary:
      "Helping students get accurate, course-specific answers outside instructor hours, with academic integrity built in.",
    problemShort: "Students need help outside office hours, and generic AI answers can be wrong or disconnected from the course.",
    status: { label: "Capstone · Western University", tone: "academic" },
    period: "September 2024 – April 2025",
    context: "Western University Computer Science capstone",
    role: "Capstone team member: design, implementation and evaluation",
    cardSignal: { value: "Pilot tested", label: "with feedback and analytics built in for evaluation" },
    overview:
      "A retrieval-augmented teaching assistant that answers student questions from the course's own material. It was my computer science capstone, built with a project team and pilot tested rather than deployed commercially.",
    problem: [
      "Students often need help when instructors and teaching assistants aren't available.",
      "General-purpose AI tools can give confident but inaccurate answers that don't reflect what the course actually teaches, and they make it easy to copy assignment answers.",
    ],
    approach: [
      "Designed the assistant around student needs, the course material and academic integrity requirements.",
      "Worked with the project team on the user-facing chat experience.",
      "Built in a testing and evaluation process, so the team could see where answers fell short and iterate.",
    ],
    solution: {
      intro: "A chat application that grounds every answer in course content.",
      features: [
        "Ingests course PDFs and retrieves the most relevant passages before answering.",
        "Generates responses from those passages rather than from general knowledge alone.",
        "Academic integrity filters that discourage copying assignment answers.",
        "Feedback and analytics for evaluation and iteration.",
      ],
    },
    diagram: {
      kind: "flows",
      flows: [
        {
          title: "How a question is answered",
          steps: [
            { label: "Student asks a question" },
            { label: "Relevant course passages retrieved", actor: "From ingested PDFs" },
            { label: "Answer generated from those passages", actor: "Integrity filters applied" },
            { label: "Student feedback recorded", actor: "For evaluation" },
          ],
        },
      ],
    },
    impact: {
      points: [
        "Pilot tested as a capstone project, not deployed commercially.",
        "Included a feedback and analytics mechanism to evaluate answer quality and guide iteration.",
      ],
    },
    technical: {
      items: [
        "Python / Flask",
        "LangChain",
        "FAISS vector retrieval",
        "MongoDB",
        "LLM-powered answer generation",
      ],
    },
    capabilities: [
      "Requirements gathering",
      "Human-centered design",
      "Evaluation",
      "Responsible AI",
      "Product implementation",
    ],
    demo: {
      label: "Watch the teaching assistant demo",
      href: "https://drive.google.com/file/d/1sjZ65qkJFyRE9lZxRNFEvgpMkwUK4XHh/view?usp=drive_link",
      // Set to true after confirming the video is public and still current.
      verified: false,
    },
  },
];

/** Homepage shows these three. */
export const featuredSlugs = ["aura-chart", "aura-triage", "aura-q"];

export const otherWork: (ExternalLink & { description: string })[] = [
  {
    label: "PulseStack AI website",
    href: "https://pulsestack.ai/",
    description: "Product communication and digital presence for PulseStack AI.",
  },
  {
    label: "Ancaster Pediatrics website",
    href: "https://ancasterpediatrics.ca/",
    description: "A patient-focused website for a pediatric clinic.",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
