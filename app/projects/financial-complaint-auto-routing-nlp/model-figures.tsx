import type { ReactNode } from "react"
import { percent, selectedCategoryRisk, sharedBenchmark, sharedRows } from "./evaluation-results"

const outcomes = [
  { key: "correct", name: "Correct routes", color: "bg-primary" },
  { key: "incorrect", name: "Incorrect routes", color: "bg-[#eab673]" },
  { key: "review", name: "Human Review", color: "bg-slate-500" },
] as const

const models = [
  { name: "V1", color: "bg-primary" },
  { name: "V2", color: "bg-slate-400" },
] as const

const riskScale = [0, 10, 20, 30, 40]
const riskMax = riskScale[riskScale.length - 1]

function Figure({
  id,
  title,
  caption,
  children,
}: {
  id?: string
  title: string
  caption: string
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

export function RoutingOutcomesFigure() {
  return (
    <Figure
      title="2024 Routing Outcomes"
      caption="Each bar represents all 6,609 evaluated complaints. The table’s misroute rate counts incorrect routes only among Auto-Route recommendations."
    >
      <div className="mt-4 grid gap-4">
        {sharedBenchmark.map((model) => (
          <div key={model.model}>
            <p className="text-sm font-medium text-foreground">{model.model} · {model.name}</p>
            <div aria-hidden="true" className="mt-2 flex h-4 overflow-hidden rounded-sm bg-background/70">
              {outcomes.map(({ key, color }) => (
                <span key={key} className={color} style={{ width: `${(model[key] / sharedRows) * 100}%` }} />
              ))}
            </div>
            <dl className="mt-2 grid grid-cols-3 gap-2 text-xs text-body-foreground">
              {outcomes.map(({ key, name, color }) => (
                <div key={key}>
                  <dt className="flex items-baseline gap-1.5">
                    <span aria-hidden="true" className={`size-2 shrink-0 rounded-sm ${color}`} />
                    {name}
                  </dt>
                  <dd className="mt-1 font-mono text-foreground">
                    {model[key].toLocaleString("en-US")}
                    <span className="block text-muted-foreground sm:inline"> ({percent(model[key], sharedRows)})</span>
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

export function MisrouteRiskFigure() {
  return (
    <Figure
      id="failure-analysis"
      title="2025 Misroute Rates"
      caption="Overall and selected categories in the primary cohort. Rates are conditional on Auto-Route recommendations. Estimates are less stable for categories with fewer routed cases."
    >
      <div aria-hidden="true" className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-body-foreground">
        {models.map(({ name, color }) => (
          <span key={name} className="flex items-center gap-2">
            <span className={`h-2 w-4 rounded-sm ${color}`} /> {name}
          </span>
        ))}
      </div>
      <dl className="mt-4 grid gap-3">
        {selectedCategoryRisk.map(({ name, rates }) => (
          <div key={name}>
            <dt className="mb-1 text-sm font-medium text-foreground">{name}</dt>
            <dd className="grid gap-1.5">
              {models.map(({ name: model, color }, i) => (
                <div key={model} className="grid grid-cols-[minmax(0,1fr)_3.5rem] items-center gap-2">
                  <span aria-hidden="true" className="h-2 rounded-sm bg-border/50">
                    <span className={`block h-full rounded-sm ${color}`} style={{ width: `${(rates[i] / riskMax) * 100}%` }} />
                  </span>
                  <span className="text-right font-mono text-xs text-body-foreground">
                    <span className="sr-only">{model} misroute rate: </span>{rates[i].toFixed(2)}%
                  </span>
                </div>
              ))}
            </dd>
          </div>
        ))}
      </dl>
      <div aria-hidden="true" className="mt-2 flex justify-between pr-16 font-mono text-xs text-muted-foreground">
        {riskScale.map((mark) => <span key={mark}>{mark}%</span>)}
      </div>
    </Figure>
  )
}
