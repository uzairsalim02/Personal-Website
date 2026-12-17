import Seo from "../components/Seo";
import { ButtonLink, Container } from "../components/ui";

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" path="/404" />
      <Container className="py-24 sm:py-32">
        <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Page not found</h1>
        <p className="mt-4 max-w-xl text-lg text-muted">That page doesn&apos;t exist or has moved.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/">Home</ButtonLink>
          <ButtonLink href="/projects" variant="secondary">View my work</ButtonLink>
        </div>
      </Container>
    </>
  );
}
