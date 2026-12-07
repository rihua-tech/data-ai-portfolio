import type { ReactNode } from "react"
import { abstentionFix, answerOutcomes, fixture, percent, strategies } from "./evaluation-results"

const axisTicks = [0, 25, 50, 75, 100]
const correctColor = "bg-primary"
const errorColor = "bg-[#eab673]"

function Figure({
  id,
  title,
  caption,
  children,
}: {
  id?: string
  title: string
  caption: ReactNode
  children: ReactNode
}) {
  return (
    <figure id={id} className="min-w-0 scroll-mt-24 self-start rounded-xl border border-border bg-card p-3 sm:p-5">
      <p className="font-semibold text-foreground">{title}</p>
      {children}
      <figcaption className="mt-3 border-t border-border pt-3 text-sm leading-relaxed text-body-foreground">
        {caption}
      </figcaption>
    </figure>
  )
}

export function RecallFigure() {
  return (
    <Figure
      title="Recall@5 by Retrieval Strategy"
      caption={`Share of labeled relevant sections retrieved in the top five, macro-averaged over ${fixture.retrieval} retrieval questions. November 2026 local run.`}
    >
      <dl className="mt-4 grid gap-3">
        {strategies.map(({ name, recall, ...rest }) => {
          const color = "highlight" in rest ? "bg-primary" : "bg-slate-400"
          return (
            <div key={name}>
              <dt className="mb-1 text-sm font-medium text-foreground">{name}</dt>
              <dd className="grid grid-cols-[minmax(0,1fr)_3.5rem] items-center gap-2">
                <span aria-hidden="true" className="h-3 rounded-sm bg-border/50">
                  <span className={`block h-full rounded-sm ${color}`} style={{ width: `${recall * 100}%` }} />
                </span>
                <span className="text-right font-mono text-xs text-body-foreground">
                  <span className="sr-only">Recall@5: </span>{percent(recall)}
                </span>
              </dd>
            </div>
          )
        })}
      </dl>
      <div aria-hidden="true" className="mt-2 flex justify-between pr-16 font-mono text-xs text-muted-foreground">
        {axisTicks.map((tick) => <span key={tick}>{tick}%</span>)}
      </div>
    </Figure>
  )
}

export function AnswerOutcomesFigure() {
  return (
    <Figure
      id="grounding-safety"
      title="Answer Outcomes · Hybrid + OpenAI"
      caption="Teal marks the expected behavior and amber marks errors. Each bar covers its own question group."
    >
      <div className="mt-4 grid gap-4">
        {answerOutcomes.map(({ label, total, correct, error }) => (
          <div key={label}>
            <p className="text-sm font-medium text-foreground">
              {label} <span className="font-normal text-muted-foreground">(n={total})</span>
            </p>
            <div aria-hidden="true" className="mt-2 flex h-4 overflow-hidden rounded-sm bg-background/70">
              <span className={correctColor} style={{ width: `${(correct.count / total) * 100}%` }} />
              <span className={errorColor} style={{ width: `${(error.count / total) * 100}%` }} />
            </div>
            <dl className="mt-2 grid grid-cols-2 gap-2 text-xs text-body-foreground">
              {[
                { ...correct, color: correctColor },
                { ...error, color: errorColor },
              ].map((outcome) => (
                <div key={outcome.label}>
                  <dt className="flex items-baseline gap-1.5">
                    <span aria-hidden="true" className={`size-2 shrink-0 rounded-sm ${outcome.color}`} />
                    {outcome.label}
                  </dt>
                  <dd className="mt-1 font-mono text-foreground">
                    {outcome.count} / {total}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </Figure>
  )
}

export function AbstentionFixFigure() {
  return (
    <Figure
      title="Abstention Fix Trade-off · Offline Regression Profile"
      caption="Separate deterministic hash-embedding profile, before and after the abstention fix. Not comparable with the Hybrid + OpenAI run."
    >
      <table className="mt-3 w-full table-fixed border-collapse text-left text-sm">
        <caption className="sr-only">Offline regression results before and after the abstention fix</caption>
        <thead className="text-xs text-muted-foreground">
          <tr>
            <th scope="col" className="w-[48%] py-1.5 font-medium">Metric</th>
            <th scope="col" className="py-1.5 text-right font-medium">Before</th>
            <th scope="col" className="py-1.5 text-right font-medium">After</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border text-body-foreground">
          {abstentionFix.map(({ label, before, after }) => (
            <tr key={label}>
              <th scope="row" className="py-1.5 pr-2 font-medium text-foreground">{label}</th>
              <td className="py-1.5 text-right font-mono">{before}</td>
              <td className="py-1.5 text-right font-mono">{after}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Figure>
  )
}

const branches = [
  {
    name: "Hybrid RAG path",
    accent: "border-t-primary",
    steps: [
      "pgvector dense search + PostgreSQL full-text search",
      "Reciprocal Rank Fusion (k=60), top 5",
      "Grounded generation",
      "Citation-ID validation against retrieved chunks",
    ],
    outcomes: [
      { label: "Cited answer", tone: "border-primary/40 bg-primary/10 text-foreground" },
      { label: "Insufficient evidence → Abstain with no sources or citations", tone: "border-[#eab673]/45 bg-[#eab673]/10 text-[#eab673]" },
    ],
  },
  {
    name: "Bounded analytics path",
    accent: "border-t-sky-500",
    steps: [
      "One of four allowlisted, typed tools",
      "Fixed checked-in sample CSV, no SQL",
    ],
    outcomes: [
      { label: "Read-only result with provenance", tone: "border-sky-500/40 bg-sky-500/10 text-foreground" },
    ],
  },
] as const

function FlowNode({ children, className = "border-border bg-background/60 text-foreground" }: { children: ReactNode; className?: string }) {
  return <span className={`block rounded-md border px-2.5 py-1.5 text-sm leading-snug ${className}`}>{children}</span>
}

function Arrow() {
  return <span aria-hidden="true" className="block py-0.5 text-center text-xs leading-none text-muted-foreground">↓</span>
}

export function ArchitectureFlowFigure() {
  return (
    <Figure
      id="architecture"
      title="Request Flow"
      caption="Simplified from the repository architecture. Both paths share one FastAPI boundary. Direct orchestration is the default, and bounded LangGraph orchestration is optional."
    >
      <ol aria-label="Shared entry steps" className="mt-4">
        <li><FlowNode>Question</FlowNode></li>
        <li><Arrow /><FlowNode>FastAPI · scope guard + route decision</FlowNode></li>
      </ol>
      <div className="mt-1 grid gap-3 sm:grid-cols-2">
        {branches.map(({ name, accent, steps, outcomes }, branchIndex) => (
          <div key={name} className="min-w-0">
            {branchIndex === 0 ? (
              <Arrow />
            ) : (
              <>
                <span className="block py-1 text-center text-xs font-medium text-muted-foreground uppercase sm:hidden">or</span>
                <span className="hidden sm:block"><Arrow /></span>
              </>
            )}
            <div className={`rounded-lg border border-border border-t-2 ${accent} bg-background/40 p-2.5`}>
              <p className="mb-2 text-xs font-semibold tracking-wide text-foreground uppercase">{name}</p>
              <ol aria-label={`${name} steps`}>
                {steps.map((step, index) => (
                  <li key={step}>
                    {index > 0 && <Arrow />}
                    <FlowNode>{step}</FlowNode>
                  </li>
                ))}
              </ol>
              <Arrow />
              <ul aria-label={`${name} outcomes`} className="grid gap-1.5">
                {outcomes.map(({ label, tone }) => (
                  <li key={label}><FlowNode className={tone}>{label}</FlowNode></li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 rounded-md border border-[#eab673]/45 bg-[#eab673]/10 px-2.5 py-1.5 text-sm leading-snug text-[#eab673]">
        Out-of-scope requests, such as private contact values or live data, abstain before retrieval or any tool runs.
      </p>
    </Figure>
  )
}
