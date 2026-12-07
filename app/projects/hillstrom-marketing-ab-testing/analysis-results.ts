// Saved aggregate results from rihua-tech/hillstrom-ab-testing at
// 1a8c4d7658f057cbf687fa7a87ff59f84f110542. Round only for presentation.
export const conversionArms = [
  { label: "No-email control", randomized: 21306, rate: 0.005726086548390125 },
  { label: "Men's email", randomized: 21307, rate: 0.01253109306800582 },
  { label: "Women's email", randomized: 21387, rate: 0.008837144059475383 },
] as const

// reports/primary-inference-results.json. Effects and interval endpoints are
// in probability units; the presentation converts them to percentage points.
export const conversionEffects = [
  {
    label: "Men's email",
    estimate: 0.006805006519615695,
    lower: 0.005014344671481532,
    upper: 0.008640723396917826,
  },
  {
    label: "Women's email",
    estimate: 0.003111057511085258,
    lower: 0.001501657131877008,
    upper: 0.004745471313672931,
  },
] as const

// reports/business-impact-results.json. Dollar values are per assigned customer,
// except for modeled net contribution across the illustrative audience.
export const campaignEconomics = [
  {
    label: "Men's email",
    incrementalRevenue: 0.7698271558945368,
    netContribution: 2579.308623578147,
    breakEven: [
      { margin: 0.2, estimate: 0.15396543117890735, lower: 0.09702794651368152, upper: 0.21090291584413315 },
      { margin: 0.4, estimate: 0.3079308623578147, lower: 0.19405589302736304, upper: 0.4218058316882663 },
      { margin: 0.6, estimate: 0.46189629353672207, lower: 0.29108383954104455, upper: 0.6327087475323995 },
    ],
  },
  {
    label: "Women's email",
    incrementalRevenue: 0.4244122159365967,
    netContribution: 1197.6488637463867,
    breakEven: [
      { margin: 0.2, estimate: 0.08488244318731934, lower: 0.03379135797675574, upper: 0.13597352839788293 },
      { margin: 0.4, estimate: 0.16976488637463868, lower: 0.06758271595351148, upper: 0.27194705679576586 },
      { margin: 0.6, estimate: 0.254647329561958, lower: 0.10137407393026722, upper: 0.4079205851936488 },
    ],
  },
] as const

export function percentagePoints(value: number) {
  return `+${(value * 100).toFixed(2)}`
}

export function dollars(value: number, digits = 2) {
  return value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })
}
