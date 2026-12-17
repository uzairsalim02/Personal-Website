import Image from "next/image";
import ContactBlock from "../components/ContactBlock";
import Seo from "../components/Seo";
import { Container, Section, TextLink } from "../components/ui";
import { aboutIntro, books, capabilities, personalInterests } from "../content/about";
import { education } from "../content/site";
import profile from "../public/profile.png";

export default function About() {
  return (
    <>
      <Seo
        title="About"
        path="/about"
        description="Uzair Salim's background in computer science, product development and operations, and MBA studies at Wilfrid Laurier University."
      />

      <div className="border-b border-line bg-surface">
        <Container className="grid gap-10 py-14 sm:py-20 md:grid-cols-[minmax(0,1fr)_13rem] md:gap-16 lg:grid-cols-[minmax(0,1fr)_15rem]">
          <div className="max-w-prose">
            <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-5xl">About me</h1>
            <div className="mt-7 space-y-5 text-lg leading-relaxed text-ink/85">
              {aboutIntro.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>
          </div>
          <div className="order-first md:order-none">
            <div className="relative h-40 w-40 overflow-hidden rounded-2xl border border-line bg-canvas md:h-52 md:w-52 lg:h-60 lg:w-60">
              <Image
                src={profile}
                alt="Portrait of Uzair Salim"
                fill
                priority
                sizes="(min-width: 1024px) 240px, (min-width: 768px) 208px, 160px"
                className="scale-[1.12] object-cover object-[52%_42%]"
                placeholder="blur"
              />
            </div>
          </div>
        </Container>
      </div>

      <Section id="education" title="Education">
        <ol className="grid gap-5 md:grid-cols-2">
          {education.map((e) => (
            <li key={e.institution} className="rounded-xl border border-line bg-surface p-6 sm:p-7">
              <p className="text-sm font-medium text-muted">{e.period}</p>
              <h3 className="mt-3 text-lg font-semibold text-ink">{e.institution}</h3>
              {e.school && <p className="text-[15px] text-ink/80">{e.school}</p>}
              <p className="mt-3 text-[15px] leading-relaxed text-ink/85">{e.credential}</p>
              <p className="mt-1 text-sm text-muted">{e.location}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        id="approach"
        title="How I approach problems"
        intro="The areas I work in, with where I've applied each one. Topics I'm currently studying are marked separately from work I've delivered."
        className="border-y border-line bg-surface"
      >
        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {capabilities.map((c) => (
            <div key={c.title} className="border-t border-line pt-6">
              <h3 className="text-lg font-semibold text-ink">{c.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/85">{c.text}</p>
              <dl className="mt-4 space-y-2 text-sm leading-relaxed">
                {c.applied && (
                  <div>
                    <dt className="inline font-semibold text-accent-dark">Applied: </dt>
                    <dd className="inline text-muted">{c.applied}</dd>
                  </div>
                )}
                {c.learning && (
                  <div>
                    <dt className="inline font-semibold text-amber-ink">Learning: </dt>
                    <dd className="inline text-muted">{c.learning}</dd>
                  </div>
                )}
              </dl>
            </div>
          ))}
        </div>
        <p className="mt-10 text-[15px] text-muted">
          See these in practice in the <TextLink href="/projects">portfolio</TextLink>.
        </p>
      </Section>

      <Section id="interests" title="Reading & interests">
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <p className="max-w-prose text-lg leading-relaxed text-ink/85">{personalInterests}</p>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">Books I&apos;ve enjoyed</h3>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {books.map((b) => (
                <li key={b.title} className="flex flex-col py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <cite className="font-semibold not-italic text-ink">{b.title}</cite>
                  <span className="text-[15px] text-muted">{b.author}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <ContactBlock />
    </>
  );
}
