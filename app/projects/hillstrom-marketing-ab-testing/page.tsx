import type { Metadata } from "next"
import type { ReactNode } from "react"
import { BadgeDollarSign, BarChart3, Beaker, FileCheck2, FileText, Github } from "lucide-react"
import { CaseAction } from "@/components/case-study"
import { Footer } from "@/components/footer"
import { Navbar } from "@/components/navbar"
import { campaignEconomics, conversionArms, conversionEffects, dollars, percentagePoints } from "./analysis-results"
import { BreakEvenFigure, ConversionLiftFigure } from "./model-figures"

const caseStudyUrl = "/projects/hillstrom-marketing-ab-testing"
const repoUrl = "https://github.com/rihua-tech/hillstrom-ab-testing"
const decisionBriefUrl = `${repoUrl}/blob/main/business-decision-brief.pdf`
const primaryReportUrl = `${repoUrl}/blob/main/reports/primary-inference.md`
const simulationReportUrl = `${repoUrl}/blob/main/reports/simulation-validation.md`
const businessImpactUrl = `${repoUrl}/blob/main/reports/business-impact-analysis.md`
const dataQualityUrl = `${repoUrl}/blob/main/reports/data-quality-audit.md`
const coverImage = "/projects/hillstrom-ab-testing/primary-conversion.svg"
const ogImage = "/projects/hillstrom-ab-testing/primary-conversion-og.png"
const coverAlt =
  "Measured two-week purchase conversion effects for Mens and Womens email assignments versus no-email Control, with individual 95 percent Newcombe intervals."

const headlineMetrics = [
  {
    value: conversionArms.reduce((total, arm) => total + arm.randomized, 0).toLocaleString("en-US"),
    label: "Randomized customers",
    context: "Three experimental arms",
  },
  ...conversionEffects.map(({ label, estimate }) => ({
    value: `${percentagePoints(estimate)} pp`,
    label: `${label} conversion lift`,
    context: "vs. no-email control",
  })),
]

const conversionRows = conversionArms.map(({ label, rate }) => {
  const effect = conversionEffects.find((effect) => effect.label === label)
  return { label, values: [`${(rate * 100).toFixed(2)}%`, effect ? `${percentagePoints(effect.estimate)} pp` : "—"] }
})

const economicsRows = [
  { label: "Incremental revenue per assigned customer", values: campaignEconomics.map((row) => dollars(row.incrementalRevenue)) },
  { label: "Modeled net contribution", values: campaignEconomics.map((row) => dollars(row.netContribution, 0)) },
  { label: "Break-even email cost per customer", values: campaignEconomics.map((row) => dollars(row.breakEven[1].estimate)) },
]

const technicalLinks = [
  { label: "Frozen analysis plan", href: `${repoUrl}/blob/plan-v1.1/01-experiment-analysis-plan.md` },
  { label: "Supporting inference", href: `${repoUrl}/blob/main/reports/supporting-inference.md` },
  { label: "Original conversion figure", href: coverImage },
  { label: "Exploratory revenue figure", href: "/projects/hillstrom-ab-testing/secondary-revenue.svg" },
  { label: "Original break-even figure", href: "/projects/hillstrom-ab-testing/break-even-email-cost.svg" },
  { label: "Contribution sensitivity figure", href: `${repoUrl}/blob/main/figures/contribution-sensitivity.svg` },
]

export const metadata: Metadata = {
  title: "Hillstrom Marketing A/B/n Testing | Rihua Van Steenburgh",
  description:
    "Data science case study of a 64,000-customer randomized marketing experiment with Holm-adjusted conversion inference, Monte Carlo validation, and scenario-based campaign economics.",
  alternates: { canonical: caseStudyUrl },
  openGraph: {
    title: "Hillstrom Marketing A/B/n Testing & Causal Impact Analysis",
    description:
      "Randomized three-arm experiment with confirmatory conversion effects, simulation validation, and explicitly modeled campaign economics.",
    url: caseStudyUrl,
    images: [{ url: ogImage, alt: coverAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hillstrom Marketing A/B/n Testing & Causal Impact Analysis",
    description:
      "Holm-adjusted causal inference and Monte Carlo validation for a 64,000-customer randomized experiment.",
    images: [ogImage],
  },
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24 space-y-3 border-t border-border py-6 sm:py-8">
      <h2 id={`${id}-heading`} className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        {title}
      </h2>
      {children}
    </section>
  )
}

function ComparisonTable({
  caption,
  columns,
  rows,
}: {
  caption: string
  columns: readonly [string, string, string]
  rows: Array<{ label: string; values: string[] }>
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <table className="w-full table-fixed border-collapse text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-secondary/70 text-foreground">
          <tr>
            <th scope="col" className="w-[40%] px-2.5 py-2.5 sm:px-3">{columns[0]}</th>
            {columns.slice(1).map((column) => (
              <th key={column} scope="col" className="px-1.5 py-2.5 text-right sm:px-3">{column}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border text-body-foreground">
          {rows.map(({ label, values }, index) => (
            <tr key={label} className={index === 0 ? undefined : "bg-primary/5"}>
              <th scope="row" className="px-2.5 py-2.5 font-medium text-foreground sm:px-3">{label}</th>
              {values.map((value, column) => (
                <td key={columns[column + 1]} className="px-2.5 py-2.5 text-right font-mono sm:px-3">{value}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function HillstromMarketingAbTestingPage() {
  return (
    <>
      <Navbar />
      <main className="relative">
        <section className="relative px-4 pt-9 pb-6 sm:px-6 sm:pt-12 sm:pb-8">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(45,212,191,0.13),transparent_45%)]" />
          <div className="relative mx-auto max-w-6xl">
            <p className="font-mono text-xs tracking-[0.2em] text-primary uppercase">Data Science Case Study</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              Hillstrom Marketing A/B/n Testing
            </h1>
            <p className="mt-3 max-w-3xl text-lg leading-relaxed text-body-foreground">
              Do promotional emails increase purchase conversion, and when are they worth the cost? I analyzed a
              randomized three-arm experiment to estimate causal effects and evaluate campaign economics.
            </p>
            <dl className="mt-5 grid gap-2 sm:grid-cols-3">
              {headlineMetrics.map(({ value, label, context }) => (
                <div key={label} className="flex items-center gap-x-3 rounded-xl border border-border bg-card/80 px-3 py-2.5 sm:flex-col sm:items-start sm:gap-1 sm:px-4 sm:py-3">
                  <dt className="order-2 text-sm font-medium text-foreground">
                    {label}
                    <span className="block text-xs font-normal text-muted-foreground">{context}</span>
                  </dt>
                  <dd className="order-1 shrink-0 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              2008 historical randomized experiment · Two-week outcomes · Financial contribution modeled, not observed profit.
            </p>
            <p className="mt-2 text-xs leading-relaxed text-primary/80">
              Python · SQL · A/B/n Testing · Statistical Inference · Causal Inference · Monte Carlo Simulation
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <CaseAction href={decisionBriefUrl} label="Business Decision Brief" icon={FileText} primary />
              <CaseAction href={repoUrl} label="GitHub Repository" icon={Github} />
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-[75rem] px-4 sm:px-6">
          <Section id="business-questions" title="Business Problem">
            <p className="max-w-3xl leading-relaxed text-body-foreground">
              Campaign teams need to know whether sending an email leads to more purchases and whether the extra
              revenue can cover campaign costs. Random assignment helps estimate what the email adds compared with
              sending nothing, giving teams evidence for a rollout decision.
            </p>
          </Section>

          <Section id="results" title="Results & Statistical Findings">
            <article id="inference" aria-labelledby="inference-heading" className="grid scroll-mt-24 gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-6">
              <div className="space-y-3">
                <h3 id="inference-heading" className="text-xl font-semibold text-foreground">Purchase Conversion Lift</h3>
                <p className="leading-relaxed text-body-foreground">
                  Compared with no email, assignment to the men’s or women’s merchandise email yielded an estimated
                  <strong className="text-foreground"> {(conversionEffects[0].estimate * 1000).toFixed(2)} and {(conversionEffects[1].estimate * 1000).toFixed(2)} additional buyers per 1,000 assigned</strong>, respectively.
                  The estimates concern assignment regardless of whether customers opened or read the email.
                </p>
                <ComparisonTable
                  caption="Historical conversion by randomized arm and absolute lift versus no-email control"
                  columns={["Experimental arm", "Conversion rate", "Absolute lift"]}
                  rows={conversionRows}
                />
                <p className="text-sm leading-relaxed text-body-foreground">
                  Percentage points (pp) are the difference between two percentages. Both effects versus
                  control were statistically significant after Holm correction (adjusted p &lt; 0.001).
                  Holm applies to the tests. The chart’s intervals are individual and do not provide
                  simultaneous coverage or adjust for multiple comparisons.
                </p>
              </div>
              <ConversionLiftFigure />
            </article>

            <article id="economics" aria-labelledby="economics-heading" className="mt-6 grid scroll-mt-24 gap-4 border-t border-border pt-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-6">
              <div className="space-y-3">
                <h3 id="economics-heading" className="text-xl font-semibold text-foreground">Campaign Economics</h3>
                <p className="leading-relaxed text-body-foreground">
                  <strong className="text-foreground">Historical revenue.</strong> The exploratory estimates compare
                  average spend with no email, include zero spenders, and carry sampling uncertainty.
                </p>
                <p className="leading-relaxed text-body-foreground">
                  <strong className="text-foreground">Modeled scenario.</strong> Assume 10,000 comparable customers per strategy,
                  a 40% contribution margin, and $0.05 incremental email cost per customer. Fixed costs are excluded.
                </p>
                <ComparisonTable
                  caption="Historical incremental revenue and illustrative contribution and break-even estimates"
                  columns={["Metric", "Men’s email", "Women’s email"]}
                  rows={economicsRows}
                />
                <p className="text-sm leading-relaxed text-body-foreground">
                  Break-even is the per-customer email cost where modeled contribution reaches zero.
                  Modeled contribution depends on the assumed margin and email cost.
                </p>
              </div>
              <BreakEvenFigure />
            </article>
          </Section>

          <Section id="design-quality" title="Data & Methodology">
            <ul className="max-w-4xl list-disc space-y-2 pl-5 leading-relaxed text-body-foreground marker:text-primary">
              <li><strong className="text-foreground">Design.</strong> The three-arm intention-to-treat analysis kept every customer in their randomized group.</li>
              <li><strong className="text-foreground">Data quality.</strong> Sample-ratio mismatch and pre-treatment balance checks passed. Independent Python and SQLite calculations reconciled assignment and purchase counts.</li>
              <li><strong className="text-foreground">Inference.</strong> I estimated absolute risk differences, used two-proportion score tests with Holm correction, and quantified uncertainty with Newcombe intervals. Supporting checks used Welch revenue intervals, bootstrap sensitivity, and covariate adjustment.</li>
              <li id="simulation" className="scroll-mt-24"><strong className="text-foreground">Simulation.</strong> Six synthetic scenarios with 2,000 repetitions each assessed false positives, family-wise error, estimator bias, and interval coverage. These checks characterize statistical behavior under specified assumptions. Campaign effectiveness and applicability to new audiences require separate evidence.</li>
            </ul>
          </Section>

          <Section id="recommendations" title="Business Insights & Recommendations">
            <ul className="max-w-4xl list-disc space-y-2 pl-5 leading-relaxed text-body-foreground marker:text-primary">
              <li>Keep both strategies under consideration based on their positive historical conversion effects.</li>
              <li>Verify current incremental costs, margins, returns, fulfillment costs, and fixed campaign costs before rollout.</li>
              <li>Run a new randomized test with a current audience and a no-email holdout.</li>
              <li>Treat the modeled ranking as descriptive. It cannot establish statistical superiority between strategies.</li>
            </ul>
          </Section>

          <Section id="limitations" title="Limitations & Responsible Use">
            <ul className="max-w-4xl list-disc space-y-2 pl-5 leading-relaxed text-body-foreground marker:text-primary">
              <li>The 2008 results may not generalize to current audiences. The analysis plan was written after the experiment and discloses prior exposure to an unverified approximate pooled conversion rate.</li>
              <li>Missing unique customer IDs prevented independent verification of customer uniqueness. Unsubscribes and other campaign guardrails were unavailable.</li>
              <li>The emails promoted men’s or women’s merchandise. These labels describe merchandise categories, independent of customer gender. The study had no direct confirmatory comparison between the strategies and validated no individualized targeting policy.</li>
              <li>Revenue was exploratory and financial assumptions hypothetical. The experiment did not observe actual profit or ROI.</li>
            </ul>
          </Section>

          <Section id="evidence" title="Project Resources">
            <div className="flex flex-wrap gap-2">
              <CaseAction href={decisionBriefUrl} label="Business Decision Brief" icon={FileText} primary />
              <CaseAction href={repoUrl} label="GitHub Repository" icon={Github} />
              <CaseAction href={primaryReportUrl} label="Primary Inference Report" icon={BarChart3} />
              <CaseAction href={businessImpactUrl} label="Business Impact Analysis" icon={BadgeDollarSign} />
              <CaseAction href={simulationReportUrl} label="Simulation Validation" icon={Beaker} />
              <CaseAction href={dataQualityUrl} label="Data Quality Audit" icon={FileCheck2} />
            </div>
            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {technicalLinks.map(({ href, label }) => (
                <li key={href}>
                  <a href={href} className="font-medium text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </Section>
        </div>
      </main>
      <Footer />
    </>
  )
}
