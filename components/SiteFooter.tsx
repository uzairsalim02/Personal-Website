import Link from "next/link";
import { links, nav, site } from "../content/site";
import { Container } from "./ui";

export default function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface">
      <Container className="flex flex-col gap-6 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          <span className="font-semibold text-ink">{site.name}</span> · Business, product and technology
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-ink">
              {item.label}
            </Link>
          ))}
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
            GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </nav>
      </Container>
    </footer>
  );
}
