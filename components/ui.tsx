import Link from "next/link";
import type { ReactNode } from "react";
import type { Metric, Status } from "../content/types";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-site px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Section({
  id,
  title,
  intro,
  children,
  className = "",
  headingLevel = 2,
  action,
}: {
  id?: string;
  title?: string;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
  headingLevel?: 2 | 3;
  action?: ReactNode;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const headingId = id ? `${id}-heading` : undefined;
  return (
    <section id={id} aria-labelledby={title ? headingId : undefined} className={`py-14 sm:py-20 ${className}`}>
      <Container>
        {title && (
          <div className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <Heading id={headingId} className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {title}
              </Heading>
              {intro && <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">{intro}</p>}
            </div>
            {action && <div className="shrink-0">{action}</div>}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-[15px] font-semibold transition-colors";
const buttonStyles = {
  primary: `${buttonBase} bg-accent text-white hover:bg-accent-dark`,
  secondary: `${buttonBase} border border-line bg-surface text-ink hover:border-ink/40`,
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof buttonStyles;
  external?: boolean;
}) {
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={buttonStyles[variant]}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={buttonStyles[variant]}>
      {children}
    </Link>
  );
}

export function TextLink({
  href,
  children,
  external = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
}) {
  const cls = `font-semibold text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`inline-block transition-transform ${className}`}>
      →
    </span>
  );
}

const toneStyles: Record<Status["tone"], string> = {
  live: "bg-accent-soft text-accent-dark",
  progress: "bg-amber-soft text-amber-ink",
  academic: "bg-[#EDEFF2] text-[#3B4652]",
};

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold ${toneStyles[status.tone]}`}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
      <span className="sr-only">Status: </span>
      {status.label}
    </span>
  );
}

export function MetricGrid({ metrics, columns = 3 }: { metrics: Metric[]; columns?: 2 | 3 }) {
  const cols = columns === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2";
  return (
    <dl className={`grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line ${cols}`}>
      {metrics.map((m) => (
        <div key={m.value + m.label} className="flex flex-col bg-surface p-5 sm:p-6">
          <dt className="order-2 mt-2 text-[15px] leading-snug text-ink/85">{m.label}</dt>
          <dd className="order-1 text-3xl font-semibold tracking-tight text-ink sm:text-[2.1rem]">{m.value}</dd>
          <dd className="order-3 mt-3 text-xs font-medium uppercase tracking-wide text-muted">{m.scope}</dd>
        </div>
      ))}
    </dl>
  );
}

export function PageHeader({ title, intro, children }: { title: string; intro?: ReactNode; children?: ReactNode }) {
  return (
    <div className="border-b border-line bg-surface">
      <Container className="py-14 sm:py-20">
        <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>}
        {children}
      </Container>
    </div>
  );
}
