import { contact, links } from "../content/site";
import { ButtonLink, Container } from "./ui";

export default function ContactBlock({ headingLevel = 2 }: { headingLevel?: 1 | 2 }) {
  const Heading = headingLevel === 1 ? "h1" : "h2";
  return (
    <section aria-labelledby="contact-heading" className="py-14 sm:py-20">
      <Container>
        <div className="rounded-2xl border border-line bg-surface px-6 py-10 sm:px-12 sm:py-14">
          <Heading id="contact-heading" className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {contact.heading}
          </Heading>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{contact.text}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href={links.linkedin} external>
              Connect on LinkedIn
            </ButtonLink>
            {links.email && (
              <ButtonLink href={`mailto:${links.email}`} variant="secondary">
                Email me
              </ButtonLink>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
