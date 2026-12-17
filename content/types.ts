// Shared types for the portfolio content. Edit the data files in this
// folder (site.ts, about.ts, experience.ts, projects.ts) to update copy;
// layout components read from them and should not need to change.

export type ExternalLink = {
  label: string;
  href: string;
};

/** A link that should only render once someone has confirmed it works and is safe to share. */
export type GatedLink = ExternalLink & {
  verified: boolean;
};

export type Metric = {
  value: string;
  label: string;
  /** Where the number comes from, shown beside it so scope is never ambiguous. */
  scope: string;
};

export type StatusTone = "live" | "progress" | "academic";

export type Status = {
  label: string;
  tone: StatusTone;
};

export type FlowStep = {
  label: string;
  /** Who does this step, e.g. "Staff", "System", "Clinician". */
  actor?: string;
};

export type Flow = {
  title: string;
  steps: FlowStep[];
  /** Text describing a loop back to the first step, for cyclical flows. */
  loopLabel?: string;
};

export type Diagram =
  | { kind: "before-after"; before: Flow; after: Flow; note?: string }
  | { kind: "flows"; flows: Flow[]; note?: string };

export type PlannedEvaluation = {
  intro: string;
  method: { step: string; description: string }[];
  kpis: string[];
  framework: string;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  /** One sentence used on cards and as the page description. */
  summary: string;
  /** The problem in a phrase, for cards. */
  problemShort: string;
  status: Status;
  period?: string;
  context: string;
  role: string;
  /** The single signal shown on cards. */
  cardSignal: { value: string; label: string };
  overview: string;
  problem: string[];
  approach: string[];
  solution: { intro: string; features: string[]; note?: string };
  diagram: Diagram;
  impact: {
    metrics?: Metric[];
    points?: string[];
    planned?: PlannedEvaluation;
    note?: string;
  };
  technical?: { items: string[]; note?: string };
  capabilities: string[];
  demo?: GatedLink;
};

export type ExperienceEntry = {
  role: string;
  organization: string;
  period: string;
  /** e.g. "Part-time"; shown wherever the role's dates are shown. */
  employmentType?: string;
  location?: string;
  /** Render with smaller type, for older entries. */
  compact?: boolean;
  /** One line on the angle this role covers. */
  focus?: string;
  bullets: string[];
  related?: { label: string; href: string }[];
};

export type EducationEntry = {
  institution: string;
  school?: string;
  credential: string;
  period: string;
  location: string;
};
