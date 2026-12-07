import type { ReactNode } from "react"
import { campaignEconomics, conversionEffects, dollars, percentagePoints } from "./analysis-results"

type Interval = { estimate: number; lower: number; upper: number }

function IntervalPlot({
  groups,
  min,
  max,
  ticks,
  format,
  tickLabel,
}: {
  groups: ReadonlyArray<{ label: string; rows: ReadonlyArray<Interval & { label?: string }> }>
  min: number
  max: number
  ticks: number[]
  format: (value: number) => string
  tickLabel: (value: number) => string
}) {
  const position = (value: number) => `${((value - min) / (max - min)) * 100}%`

  return (
    <div className="mt-4 space-y-3">
      {groups.map((group) => (
        <div key={group.label} className="space-y-2">
          <p className="text-sm font-medium text-foreground">{group.label}</p>
          {group.rows.map(({ label, estimate, lower, upper }) => (
            <div key={label ?? group.label}>
              <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-2 text-xs text-body-foreground">
                {label && <span>{label}</span>}
                <span className="font-mono">
                  <span className="sr-only">Estimate </span>{format(estimate)}
                  <span className="sr-only">, interval </span>
                  {" "}[{format(lower)}, {format(upper)}]
                </span>
              </div>
              <div aria-hidden="true" className="relative mx-1 h-4 rounded-sm bg-background/70">
                {ticks.map((tick) => (
                  <span
                    key={tick}
                    className={tick === 0 ? "absolute inset-y-0 w-px border-l border-dashed border-muted-foreground" : "absolute inset-y-0 w-px bg-border"}
                    style={{ left: position(tick) }}
                  />
                ))}
                <span
                  className="absolute top-1/2 -translate-y-1/2 border-y-2 border-primary/70"
                  style={{ left: position(lower), right: `calc(100% - ${position(upper)})` }}
                />
                <span
                  className="absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-card bg-primary"
                  style={{ left: position(estimate) }}
                />
              </div>
            </div>
          ))}
        </div>
      ))}
      <div aria-hidden="true" className="relative mx-1 h-4 font-mono text-xs text-muted-foreground">
        {ticks.map((tick) => (
          <span
            key={tick}
            className="absolute -translate-x-1/2"
            style={{ left: position(tick) }}
          >
            {tickLabel(tick)}
          </span>
        ))}
      </div>
    </div>
  )
}

function Figure({ title, caption, children }: { title: string; caption: string; children: ReactNode }) {
  return (
    <figure className="min-w-0 self-start rounded-xl border border-border bg-card p-3 sm:p-5">
      <p className="font-semibold text-foreground">{title}</p>
      {children}
      <figcaption className="mt-3 border-t border-border pt-3 text-sm leading-relaxed text-body-foreground">
        {caption}
      </figcaption>
    </figure>
  )
}

export function ConversionLiftFigure() {
  return (
    <Figure
      title="Purchase Conversion Lift"
      caption="Percentage-point change versus no-email control. The dashed line at 0 marks no effect. Bars show individual 95% Newcombe intervals."
    >
      <IntervalPlot
        groups={conversionEffects.map(({ label, ...interval }) => ({ label, rows: [interval] }))}
        min={-0.0006}
        max={0.0106}
        ticks={[0, 0.0025, 0.005, 0.0075, 0.01]}
        format={percentagePoints}
        tickLabel={(value) => String(value * 100)}
      />
    </Figure>
  )
}

export function BreakEvenFigure() {
  return (
    <Figure
      title="Break-even Email Cost"
      caption="Modeled dollars per assigned customer by assumed margin. Bars apply each margin to the individual 95% Welch revenue interval. They exclude uncertainty in the margin itself."
    >
      <IntervalPlot
        groups={campaignEconomics.map((strategy) => ({
          label: strategy.label,
          rows: strategy.breakEven.map((row) => ({
            ...row,
            label: `${Math.round(row.margin * 100)}% margin`,
          })),
        }))}
        min={-0.04}
        max={0.66}
        ticks={[0, 0.2, 0.4, 0.6]}
        format={dollars}
        tickLabel={(value) => dollars(value)}
      />
    </Figure>
  )
}
