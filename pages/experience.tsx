import ContactBlock from "../components/ContactBlock";
import ExperienceItem from "../components/ExperienceItem";
import Seo from "../components/Seo";
import { PageHeader, Section, TextLink } from "../components/ui";
import { currentExperience, earlierExperience } from "../content/experience";

export default function Experience() {
  return (
    <>
      <Seo
        title="Experience"
        path="/experience"
        description="Experience of Uzair Salim: Founder of PulseStack AI, Operations & Process Improvement Analyst at Rapid Access Pediatrics, and Software Engineer Intern at AudienceView."
      />
      <PageHeader
        title="Experience"
        intro={
          <>
            My two most recent roles overlap. At PulseStack AI I built the products; at Rapid Access Pediatrics I used them to
            improve how one clinic operates, and measured the results there. Education is on the{" "}
            <TextLink href="/about#education">About page</TextLink>.
          </>
        }
      />

      <Section id="recent" title="Recent experience">
        <div>
          {currentExperience.map((e) => (
            <ExperienceItem key={e.organization} entry={e} />
          ))}
        </div>
      </Section>

      <Section id="earlier" title="Earlier experience" className="border-t border-line bg-surface">
        <div>
          {earlierExperience.map((e) => (
            <ExperienceItem key={e.organization} entry={e} compact />
          ))}
        </div>
      </Section>

      <ContactBlock />
    </>
  );
}
