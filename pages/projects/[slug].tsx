import type { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import FlowDiagram from "../../components/FlowDiagram";
import Seo from "../../components/Seo";
import { Arrow, ButtonLink, Container, MetricGrid, StatusBadge } from "../../components/ui";
import { getProject, projects } from "../../content/projects";
import type { Project } from "../../content/types";

type Props = { slug: string };

export const getStaticPaths: GetStaticPaths = () => ({
  paths: projects.map((p) => ({ params: { slug: p.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = ({ params }) => {
  const slug = String(params?.slug);
  if (!getProject(slug)) return { notFound: true };
  return { props: { slug } };
};

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24 border-t border-line pt-10 first:border-t-0 first:pt-0">
      <h2 id={`${id}-heading`} className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className="max-w-prose space-y-4 text-[17px] leading-relaxed text-ink/85">
      {items.map((t) => (
        <p key={t.slice(0, 40)}>{t}</p>
      ))}
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="max-w-prose space-y-3">
      {items.map((t) => (
        <li key={t} className="relative pl-5 text-[17px] leading-relaxed text-ink/85">
          <span aria-hidden="true" className="absolute left-0 top-[0.8em] h-px w-2.5 bg-muted" />
          {t}
        </li>
      ))}
    </ul>
  );
}

function Note({ children }: { children: ReactNode }) {
  return <p className="mt-5 max-w-prose border-l-2 border-accent/40 pl-4 text-[15px] leading-relaxed text-muted">{children}</p>;
}

function Impact({ project }: { project: Project }) {
  const { metrics, points, planned, note } = project.impact;
  return (
    <>
      {metrics && <MetricGrid metrics={metrics} />}
      {points && (
        <div className={metrics ? "mt-6" : ""}>
          <Bullets items={points} />
        </div>
      )}
      {planned && (
        <div className="space-y-8">
          <p className="max-w-prose text-[17px] leading-relaxed text-ink/85">{planned.intro}</p>
          <ol className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-5">
            {planned.method.map((m) => (
              <li key={m.step} className="bg-surface p-4">
                <p className="font-semibold text-ink">{m.step}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{m.description}</p>
              </li>
            ))}
          </ol>
          <div>
            <h3 className="font-semibold text-ink">Planned KPIs</h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {planned.kpis.map((k) => (
                <li
                  key={k}
                  className="flex items-center justify-between gap-3 rounded-lg border border-line bg-surface px-4 py-3 text-[15px] text-ink"
                >
                  {k}
                  <span className="shrink-0 text-xs font-medium text-amber-ink">Not yet measured</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-ink">Analytical framework</h3>
            <p className="mt-2 max-w-prose text-[17px] leading-relaxed text-ink/85">{planned.framework}</p>
          </div>
        </div>
      )}
      {note && <Note>{note}</Note>}
    </>
  );
}

export default function CaseStudy({ slug }: Props) {
  const project = getProject(slug)!;
  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];
  const showDemo = project.demo?.verified;

  const facts: { term: string; value: ReactNode }[] = [
    { term: "Status", value: <StatusBadge status={project.status} /> },
    { term: "Role", value: project.role },
    { term: "Context", value: project.context },
    ...(project.period ? [{ term: "Dates", value: project.period }] : []),
  ];
  const capabilities = (
    <ul className="flex flex-wrap gap-2">
      {project.capabilities.map((c) => (
        <li key={c} className="rounded-md bg-canvas px-2.5 py-1 text-sm text-ink/85">
          {c}
        </li>
      ))}
    </ul>
  );

  return (
    <>
      <Seo title={`${project.title}: ${project.subtitle}`} path={`/projects/${project.slug}`} description={project.summary} />

      <article>
        <header className="border-b border-line bg-surface">
          <Container className="py-12 sm:py-16">
            <Link href="/projects" className="group text-sm font-semibold text-accent hover:text-accent-dark">
              <span aria-hidden="true" className="inline-block transition-transform group-hover:-translate-x-1">
                ←
              </span>{" "}
              All work
            </Link>
            <h1 className="mt-6 text-3xl font-semibold tracking-tight text-ink sm:text-5xl">{project.title}</h1>
            <p className="mt-2 text-lg font-medium text-muted sm:text-xl">{project.subtitle}</p>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink/85 sm:text-xl">{project.overview}</p>

            <dl className="mt-10 grid gap-x-8 gap-y-5 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
              {facts.map((f) => (
                <div key={f.term}>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-muted">{f.term}</dt>
                  <dd className="mt-1.5 text-[15px] leading-snug text-ink">{f.value}</dd>
                </div>
              ))}
              <div className="sm:col-span-2 lg:col-span-4">
                <dt className="text-xs font-semibold uppercase tracking-wide text-muted">Business capabilities</dt>
                <dd className="mt-2">{capabilities}</dd>
              </div>
            </dl>
          </Container>
        </header>

        <Container className="py-12 sm:py-16">
          <div className="min-w-0 space-y-12">
            <Block id="problem" title="The problem">
              <Paragraphs items={project.problem} />
            </Block>

            <Block id="approach" title="My approach">
              <Bullets items={project.approach} />
            </Block>

            <Block id="solution" title={project.status.tone === "progress" ? "What's being built" : "The solution"}>
              <p className="max-w-prose text-[17px] leading-relaxed text-ink/85">{project.solution.intro}</p>
              <div className="mt-5">
                <Bullets items={project.solution.features} />
              </div>
              <div className="mt-8">
                <FlowDiagram diagram={project.diagram} />
              </div>
              {project.solution.note && <Note>{project.solution.note}</Note>}
            </Block>

            <Block id="impact" title={project.impact.planned ? "Planned evaluation" : "Impact"}>
              <Impact project={project} />
            </Block>

            {project.technical && (
              <Block id="technical" title="Technical details">
                <ul className="flex flex-wrap gap-2">
                  {project.technical.items.map((t) => (
                    <li key={t} className="rounded-md border border-line bg-surface px-3 py-1.5 text-sm text-ink/85">
                      {t}
                    </li>
                  ))}
                </ul>
                {project.technical.note && <Note>{project.technical.note}</Note>}
              </Block>
            )}

            {showDemo && project.demo && (
              <Block id="demo" title="Demo">
                <ButtonLink href={project.demo.href} external variant="secondary">
                  {project.demo.label}
                </ButtonLink>
              </Block>
            )}
          </div>

        </Container>

        <nav aria-label="More case studies" className="border-t border-line bg-surface">
          <Container className="flex flex-col gap-4 py-10 sm:flex-row sm:items-center sm:justify-between">
            <Link href="/projects" className="text-[15px] font-semibold text-muted hover:text-ink">
              All work
            </Link>
            <Link href={`/projects/${next.slug}`} className="group text-right">
              <span className="block text-sm text-muted">Next case study</span>
              <span className="text-lg font-semibold text-ink group-hover:text-accent">
                {next.title} <Arrow className="group-hover:translate-x-1" />
              </span>
            </Link>
          </Container>
        </nav>
      </article>
    </>
  );
}
