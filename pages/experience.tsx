import ContactBlock from "../components/ContactBlock";
import ExperienceItem from "../components/ExperienceItem";
import Seo from "../components/Seo";
import { PageHeader, Section, TextLink } from "../components/ui";
import { entrepreneurshipLeadership, professionalExperience } from "../content/experience";

export default function Experience() {
  return (
    <>
      <Seo
        title="Experience"
        path="/experience"
        description="Experience of Uzair Salim: Operations & Process Improvement Analyst at Rapid Access Pediatrics, Software Engineer Intern at AudienceView, and part-time Co-Founder of PulseStack AI."
      />
      <PageHeader
        title="Experience"
        intro={
          <>
            Professional experience in operations, process improvement and software delivery, alongside entrepreneurial and
            leadership work. My role at Rapid Access Pediatrics overlapped with my part-time work at PulseStack AI: the clinic
            results below were measured at Rapid Access Pediatrics. Education is on the{" "}
            <TextLink href="/about#education">About page</TextLink>.
          </>
        }
      />

      <Section id="professional" title="Professional experience">
        <div>
          {professionalExperience.map((e) => (
            <ExperienceItem key={e.organization} entry={e} />
          ))}
        </div>
      </Section>

      <Section id="entrepreneurship" title="Entrepreneurship & leadership" className="border-t border-line bg-surface">
        <div>
          {entrepreneurshipLeadership.map((e) => (
            <ExperienceItem key={e.organization} entry={e} />
          ))}
        </div>
      </Section>

      <ContactBlock />
    </>
  );
}
