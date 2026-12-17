import Link from "next/link";
import type { ExperienceEntry } from "../content/types";
import { Arrow } from "./ui";

export default function ExperienceItem({ entry }: { entry: ExperienceEntry }) {
  const compact = entry.compact ?? false;
  return (
    <article className="grid gap-3 border-t border-line py-8 first:border-t-0 first:pt-0 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] md:gap-10">
      <div className="text-sm text-muted">
        <p className="font-medium text-ink/80">{entry.period}</p>
        {entry.employmentType && <p className="mt-1 font-medium text-ink/80">{entry.employmentType}</p>}
        {entry.location && <p className="mt-1">{entry.location}</p>}
      </div>
      <div className="min-w-0">
        <h3 className={`${compact ? "text-lg" : "text-xl"} font-semibold tracking-tight text-ink`}>
          {entry.role}
          <span className="font-normal text-muted"> · {entry.organization}</span>
        </h3>
        {entry.focus && <p className="mt-2 text-[15px] leading-relaxed text-accent-dark">{entry.focus}</p>}
        <ul className="mt-4 max-w-prose space-y-2.5">
          {entry.bullets.map((b) => (
            <li key={b} className="relative pl-5 text-[15px] leading-relaxed text-ink/85">
              <span aria-hidden="true" className="absolute left-0 top-[0.7em] h-px w-2.5 bg-muted" />
              {b}
            </li>
          ))}
        </ul>
        {entry.related && (
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2" aria-label={`Related work for ${entry.organization}`}>
            {entry.related.map((r) => (
              <li key={r.href + r.label}>
                <Link href={r.href} className="group text-sm font-semibold text-accent hover:text-accent-dark">
                  {r.label} <Arrow className="group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
