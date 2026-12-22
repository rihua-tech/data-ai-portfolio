// Published evaluation artifacts at source commit 62634cfe60059a499ad03204b0c7e0813bc21c81.
const artifactRoot =
  "https://github.com/rihua-tech/permit-processing-analytics/blob/62634cfe60059a499ad03204b0c7e0813bc21c81/reports"

// study2/business_summary.json, sorted by observed median.
const permitMedians = [
  { type: "New", count: 473, actual: 190, predicted: 222.2545623779297 },
  { type: "Change of Use Only", count: 9, actual: 88, predicted: 50.3164291381836 },
  { type: "Addition/Alteration", count: 1868, actual: 40, predicted: 35.718719482421875 },
  { type: "Tenant Improvement", count: 78, actual: 34, predicted: 30.909388542175293 },
  { type: "Temporary", count: 30, actual: 15, predicted: 45.68538284301758 },
]

// phase4/final_weekly_predictions.md, in week-ending order.
// Columns are actual, XGBoost, previous week, and same week 52 weeks earlier.
const weeklyPredictions = [
  [80, 96.2, 75, 84], // 2025-01-05
  [106, 107.6, 80, 115], // 2025-01-12
  [102, 100.4, 106, 91], // 2025-01-19
  [90, 90.1, 102, 82], // 2025-01-26
  [113, 95.1, 90, 104], // 2025-02-02
  [89, 103.4, 113, 121], // 2025-02-09
  [104, 94.6, 89, 94], // 2025-02-16
  [89, 89, 104, 77], // 2025-02-23
  [131, 99.1, 89, 106], // 2025-03-02
  [131, 113.8, 131, 118], // 2025-03-09
  [98, 121.2, 131, 139], // 2025-03-16
  [115, 105.3, 98, 122], // 2025-03-23
  [108, 115.3, 115, 99], // 2025-03-30
  [118, 110.3, 108, 107], // 2025-04-06
  [88, 110.7, 118, 115], // 2025-04-13
  [131, 109.2, 88, 114], // 2025-04-20
  [126, 118, 131, 115], // 2025-04-27
  [116, 121.2, 126, 107], // 2025-05-04
  [99, 106.8, 116, 96], // 2025-05-11
  [127, 118, 99, 111], // 2025-05-18
  [101, 122.4, 127, 103], // 2025-05-25
  [81, 105.2, 101, 80], // 2025-06-01
  [86, 100.8, 81, 95], // 2025-06-08
  [116, 113.2, 86, 120], // 2025-06-15
  [104, 107, 116, 99], // 2025-06-22
  [141, 103.9, 104, 112], // 2025-06-29
  [103, 107.1, 141, 69], // 2025-07-06
  [97, 106.7, 103, 84], // 2025-07-13
  [119, 105.6, 97, 124], // 2025-07-20
  [125, 113.1, 119, 131], // 2025-07-27
  [140, 117.9, 125, 114], // 2025-08-03
  [103, 124.5, 140, 105], // 2025-08-10
  [117, 112.1, 103, 97], // 2025-08-17
  [133, 118.3, 117, 104], // 2025-08-24
  [123, 135.8, 133, 93], // 2025-08-31
  [91, 117.1, 123, 118], // 2025-09-07
  [106, 110.8, 91, 108], // 2025-09-14
  [131, 110.9, 106, 115], // 2025-09-21
  [118, 114.3, 131, 88], // 2025-09-28
  [103, 109.6, 118, 123], // 2025-10-05
  [104, 98.1, 103, 84], // 2025-10-12
  [136, 115.3, 104, 119], // 2025-10-19
  [124, 124.3, 136, 122], // 2025-10-26
  [96, 123, 124, 128], // 2025-11-02
  [122, 107.6, 96, 133], // 2025-11-09
  [74, 121.9, 122, 173], // 2025-11-16
  [112, 101.5, 74, 83], // 2025-11-23
  [82, 83.8, 112, 44], // 2025-11-30
  [121, 103.1, 82, 85], // 2025-12-07
  [117, 105.5, 121, 106], // 2025-12-14
  [100, 111.1, 117, 114], // 2025-12-21
  [94, 97.6, 100, 75], // 2025-12-28
] as const

const weeklySeries = [
  { label: "Actual", column: 0, color: "var(--foreground)", width: 2 },
  { label: "XGBoost", column: 1, color: "var(--primary)", width: 2.5 },
  { label: "Previous week", column: 2, color: "var(--muted-foreground)", width: 1.25, dash: "3 3" },
  { label: "52 weeks earlier", column: 3, color: "var(--chart-4)", width: 1.25, dash: "7 4" },
] as const

const chartLink = "font-medium text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
const plot = { left: 60, right: 620, top: 12, bottom: 254, min: 40, max: 180 }
const dayTicks = [0, 50, 100, 150, 200, 250]
const weekTicks = [
  { index: 0, label: "Jan" },
  { index: 13, label: "Apr" },
  { index: 26, label: "Jul" },
  { index: 39, label: "Oct" },
  { index: 51, label: "Dec" },
]

function weekX(index: number) {
  return plot.left + (index * (plot.right - plot.left)) / (weeklyPredictions.length - 1)
}

function volumeY(count: number) {
  return plot.bottom - ((count - plot.min) / (plot.max - plot.min)) * (plot.bottom - plot.top)
}

export function PermitCategoryFigure() {
  return (
    <figure className="@container rounded-xl border border-border bg-card p-3 sm:p-5">
      <p className="font-semibold text-foreground">Median processing days by permit type</p>
      <div aria-hidden="true" className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-body-foreground">
        <span className="flex items-center gap-2"><span className="h-2 w-4 rounded-sm bg-foreground/75" /> Actual</span>
        <span className="flex items-center gap-2"><span className="h-2 w-4 rounded-sm bg-primary" /> XGBoost</span>
      </div>
      <dl className="mt-4 grid gap-3">
        {permitMedians.map(({ type, count, actual, predicted }) => (
          <div key={type} className="grid min-w-0 gap-1.5 @min-[25rem]:grid-cols-[11rem_minmax(0,1fr)] @min-[25rem]:items-center @min-[25rem]:gap-3">
            <dt className="text-sm text-foreground">
              {type} <span className="text-muted-foreground">(n={count.toLocaleString("en-US")})</span>
            </dt>
            <dd className="grid gap-1">
              {[
                { label: "Actual", value: actual, color: "bg-foreground/75" },
                { label: "XGBoost", value: predicted, color: "bg-primary" },
              ].map(({ label, value, color }) => (
                <div key={label} className="grid grid-cols-[minmax(0,1fr)_2.75rem] items-center gap-2">
                  <span aria-hidden="true" className="h-2 rounded-sm bg-border/50">
                    <span
                      className={`block h-full rounded-sm ${color}`}
                      style={{ width: `${(value / 250) * 100}%` }}
                    />
                  </span>
                  <span className="text-right font-mono text-sm text-body-foreground">
                    <span className="sr-only">{label}: </span>{value.toFixed(1)}
                  </span>
                </div>
              ))}
            </dd>
          </div>
        ))}
      </dl>
      <div aria-hidden="true" className="mt-2 flex justify-between pr-[3.25rem] font-mono text-xs text-muted-foreground @min-[25rem]:ml-[11.75rem]">
        {dayTicks.map((tick) => <span key={tick}>{tick}</span>)}
      </div>
      <figcaption className="mt-3 border-t border-border pt-4 support-text text-body-foreground">
        Study 2, July–December 2024. Group medians don’t show individual prediction ranges.
        {" "}<a className={chartLink} href={`${artifactRoot}/study2/business_insights.md`}>Permit category data</a>
      </figcaption>
    </figure>
  )
}

export function WeeklyBacktestFigure() {
  return (
    <figure className="rounded-xl border border-border bg-card p-3 sm:p-5">
      <p className="font-semibold text-foreground">Weekly Building applications in 2025</p>
      <ul aria-hidden="true" className="mt-2 grid grid-cols-2 gap-x-2 gap-y-1 text-sm text-body-foreground sm:flex sm:flex-wrap sm:gap-x-4 sm:text-sm">
        {weeklySeries.map((series) => (
          <li key={series.label} className="flex items-center gap-1.5">
            <svg viewBox="0 0 22 8" className="h-2 w-5 shrink-0">
              <path d="M0 4H22" stroke={series.color} strokeWidth={series.width} strokeDasharray={"dash" in series ? series.dash : undefined} />
            </svg>
            {series.label}
          </li>
        ))}
      </ul>
      <svg
        viewBox="0 0 640 292"
        role="img"
        aria-label="Line chart of 52 weekly application counts and three model series showing actual volume, XGBoost, the previous week, and 52 weeks earlier."
        className="mt-3 block w-full"
      >
        {[40, 80, 120, 160].map((count) => (
          <g key={count}>
            <line x1={plot.left} x2={plot.right} y1={volumeY(count)} y2={volumeY(count)} stroke="var(--border)" vectorEffect="non-scaling-stroke" />
            <text x={plot.left - 8} y={volumeY(count)} dominantBaseline="middle" textAnchor="end" fill="var(--muted-foreground)" className="text-[26px] sm:text-[16px]">{count}</text>
          </g>
        ))}
        {weekTicks.map(({ index, label }) => (
          <text
            key={label}
            x={weekX(index)}
            y={285}
            textAnchor={index === 51 ? "end" : "middle"}
            fill="var(--muted-foreground)"
            className="text-[26px] sm:text-[16px]"
          >
            {label}
          </text>
        ))}
        {[...weeklySeries].reverse().map((series) => (
          <polyline
            key={series.label}
            points={weeklyPredictions.map((week, index) => `${weekX(index)},${volumeY(week[series.column])}`).join(" ")}
            fill="none"
            stroke={series.color}
            strokeWidth={series.width}
            strokeDasharray={"dash" in series ? series.dash : undefined}
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <figcaption className="mt-2 border-t border-border pt-4 support-text text-body-foreground">
        52 completed weeks, plotted from the published backtest values.
        {" "}<a className={chartLink} href={`${artifactRoot}/phase4/final_weekly_predictions.md`}>Weekly forecast data</a>
      </figcaption>
    </figure>
  )
}
