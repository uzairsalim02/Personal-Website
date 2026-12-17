import ProjectCard from "../../components/ProjectCard";
import Seo from "../../components/Seo";
import { PageHeader, Section } from "../../components/ui";
import { otherWork, projects } from "../../content/projects";

export default function Portfolio() {
  return (
    <>
      <Seo
        title="Portfolio"
        path="/projects"
        description="Case studies by Uzair Salim: AI documentation, referral workflow integration, patient flow, and a retrieval-based teaching assistant."
      />
      <PageHeader
        title="Portfolio"
        intro="Problems I've worked on, how I approached them and what changed as a result. Each case study notes what was measured, where, and what hasn't been measured yet."
      />

      <section aria-labelledby="case-studies-heading" className="py-14 sm:py-20">
        <div className="mx-auto w-full max-w-site px-5 sm:px-8">
          <h2 id="case-studies-heading" className="sr-only">
            Case studies
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((p) => (
              <ProjectCard key={p.slug} project={p} showRole />
            ))}
          </div>
        </div>
      </section>

      <Section
        id="other-work"
        title="Earlier design and development projects"
        intro="Websites I designed and built before the work above."
        className="border-t border-line bg-surface"
      >
        <ul className="divide-y divide-line border-y border-line">
          {otherWork.map((w) => (
            <li key={w.href} className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
              <div>
                <h3 className="font-semibold text-ink">{w.label}</h3>
                <p className="mt-1 text-[15px] text-muted">{w.description}</p>
              </div>
              <a
                href={w.href}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 text-sm font-semibold text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
              >
                Visit site<span className="sr-only">: {w.label} (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
