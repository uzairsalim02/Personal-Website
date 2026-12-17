import Link from "next/link";
import type { Project } from "../content/types";
import { Arrow, StatusBadge } from "./ui";

/** Whole card is clickable via a stretched link on the title. */
export default function ProjectCard({
  project,
  headingLevel = 3,
  showRole = false,
}: {
  project: Project;
  headingLevel?: 2 | 3;
  showRole?: boolean;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="group relative flex h-full flex-col rounded-xl border border-line bg-surface p-6 transition-[border-color,box-shadow] hover:border-ink/30 hover:shadow-[0_6px_24px_-12px_rgba(23,33,43,0.25)] focus-within:border-ink/30 sm:p-7">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <StatusBadge status={project.status} />
        {project.period && <span className="text-xs text-muted">{project.period}</span>}
      </div>

      <Heading className="mt-5 text-xl font-semibold tracking-tight text-ink sm:text-[1.35rem]">
        <Link
          href={`/projects/${project.slug}`}
          className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none group-focus-within:underline"
        >
          {project.title}
        </Link>
      </Heading>
      <p className="mt-1 text-sm font-medium text-muted">{project.subtitle}</p>

      <p className="mt-4 text-[15px] leading-relaxed text-ink/85">{project.problemShort}</p>

      {showRole && (
        <p className="mt-3 text-sm leading-relaxed text-muted">
          <span className="font-semibold text-ink">My role: </span>
          {project.role}
        </p>
      )}

      <div className="mt-auto pt-6">
        <div className="flex items-baseline gap-3 border-t border-line pt-5">
          <span className="shrink-0 whitespace-nowrap text-lg font-semibold text-ink">{project.cardSignal.value}</span>
          <span className="text-sm leading-snug text-muted">{project.cardSignal.label}</span>
        </div>
        <p className="mt-5 text-sm font-semibold text-accent" aria-hidden="true">
          Read case study <Arrow className="group-hover:translate-x-1" />
        </p>
      </div>
    </article>
  );
}
