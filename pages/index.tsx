import Link from "next/link";
import ContactBlock from "../components/ContactBlock";
import ProjectCard from "../components/ProjectCard";
import Seo from "../components/Seo";
import { Arrow, ButtonLink, Container, MetricGrid, Section, TextLink } from "../components/ui";
import { entrepreneurshipLeadership, professionalExperience } from "../content/experience";
import { featuredSlugs, projects } from "../content/projects";
import { education, hero, links, method, selectedImpact, site } from "../content/site";

const featured = featuredSlugs
  .map((slug) => projects.find((p) => p.slug === slug))
  .filter((p): p is (typeof projects)[number] => Boolean(p));

// Most recent professional role first, then the part-time venture.
const recentRoles = [professionalExperience[0], entrepreneurshipLeadership[0]];

export default function Home() {
  return (
    <>
      <Seo path="/" />

      {/* Hero */}
      <section className="border-b border-line bg-surface">
        <Container className="grid gap-12 py-16 sm:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-center lg:gap-16">
          <div>
            <h1>
              <span className="block text-lg font-semibold text-accent">{site.name}</span>
              <span className="mt-4 block text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
                {hero.headline}
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{hero.intro}</p>
            <ul className="mt-6 flex flex-wrap gap-x-2 gap-y-1 text-sm font-medium text-ink/80" aria-label="Credentials">
              {hero.credentials.map((c, i) => (
                <li key={c}>
                  {c}
                  {i < hero.credentials.length - 1 && (
                    <span aria-hidden="true" className="ml-2 text-line">
                      /
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/projects">View my work</ButtonLink>
              <ButtonLink href="/experience" variant="secondary">
                Experience
              </ButtonLink>
            </div>
            <p className="mt-7 text-sm text-muted">
              Find me on <TextLink href={links.linkedin} external>LinkedIn</TextLink> and{" "}
              <TextLink href={links.github} external>GitHub</TextLink>.
            </p>
          </div>

          <div className="rounded-xl border border-line bg-canvas p-6 sm:p-7">
            <h2 className="text-sm font-semibold text-ink">How I work</h2>
            <ol className="mt-5 space-y-5">
              {method.map((m, i) => (
                <li key={m.title} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-accent/40 text-xs font-semibold text-accent"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-[15px] font-semibold text-ink">{m.title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-muted">{m.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <Section
        id="impact"
        title="Selected impact"
        intro="Results from products I've built and processes I've redesigned. Each figure is labelled with where it was measured."
      >
        <MetricGrid metrics={selectedImpact} />
      </Section>

      <Section
        id="work"
        title="Selected work"
        intro="Case studies that start with the business problem, then cover the approach, the solution and how it was measured."
        className="pt-0 sm:pt-0"
        action={
          <Link href="/projects" className="group text-[15px] font-semibold text-accent hover:text-accent-dark">
            View all work <Arrow className="group-hover:translate-x-1" />
          </Link>
        }
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </Section>

      <Section id="career" title="Career at a glance" className="border-y border-line bg-surface">
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">Education</h3>
            <ul className="mt-5 space-y-6">
              {education.map((e) => (
                <li key={e.institution}>
                  <p className="font-semibold text-ink">{e.credential}</p>
                  <p className="mt-1 text-[15px] text-muted">
                    {e.institution} · {e.period}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-6">
              <TextLink href="/about">More about me</TextLink>
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">Recent experience</h3>
            <ul className="mt-5 space-y-6">
              {recentRoles.map((r) => (
                <li key={r.organization}>
                  <p className="font-semibold text-ink">
                    {r.role}, {r.organization}
                  </p>
                  <p className="mt-1 text-[15px] text-muted">
                    {r.employmentType ? `${r.employmentType} · ` : ""}
                    {r.period}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-6">
              <TextLink href="/experience">Full experience</TextLink>
            </p>
          </div>
        </div>
      </Section>

      <ContactBlock />
    </>
  );
}
