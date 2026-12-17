import type { Diagram, Flow } from "../content/types";

function FlowRow({ flow, emphasis = false }: { flow: Flow; emphasis?: boolean }) {
  return (
    <figure className="min-w-0">
      <figcaption className={`mb-3 text-sm font-semibold ${emphasis ? "text-accent-dark" : "text-muted"}`}>
        {flow.title}
      </figcaption>
      <ol className="flex flex-col gap-2 lg:flex-row lg:items-stretch lg:gap-0">
        {flow.steps.map((step, i) => (
          <li key={step.label} className="flex flex-col lg:flex-1 lg:flex-row lg:items-center">
            <div
              className={`flex h-full flex-1 flex-col justify-center rounded-lg border px-3.5 py-3 ${
                emphasis ? "border-accent/35 bg-accent-soft/60" : "border-line bg-canvas"
              }`}
            >
              <span className="text-[13px] font-medium text-muted">
                <span className="sr-only">Step </span>
                {i + 1}
              </span>
              <span className="mt-0.5 text-[15px] font-medium leading-snug text-ink">{step.label}</span>
              {step.actor && <span className="mt-1.5 text-xs leading-snug text-muted">{step.actor}</span>}
            </div>
            {i < flow.steps.length - 1 && (
              <span
                aria-hidden="true"
                className="flex h-5 items-center justify-center text-muted lg:h-auto lg:w-6 lg:shrink-0"
              >
                <span className="lg:hidden">↓</span>
                <span className="hidden lg:inline">→</span>
              </span>
            )}
          </li>
        ))}
      </ol>
      {flow.loopLabel && (
        <p className="mt-2 flex items-center gap-2 text-sm text-muted">
          <span aria-hidden="true">↺</span>
          {flow.loopLabel}
        </p>
      )}
    </figure>
  );
}

export default function FlowDiagram({ diagram }: { diagram: Diagram }) {
  return (
    <div className="rounded-xl border border-line bg-surface p-5 sm:p-7">
      <div className="flex flex-col gap-8">
        {diagram.kind === "before-after" ? (
          <>
            <FlowRow flow={diagram.before} />
            <FlowRow flow={diagram.after} emphasis />
          </>
        ) : (
          diagram.flows.map((flow, i) => <FlowRow key={flow.title} flow={flow} emphasis={i === 0} />)
        )}
      </div>
      {diagram.note && <p className="mt-6 border-t border-line pt-4 text-sm text-muted">{diagram.note}</p>}
    </div>
  );
}
