import type { Metadata } from "next"
import type { ReactNode } from "react"
import { BadgeDollarSign, BarChart3, Beaker, FileCheck2, FileText, Github } from "lucide-react"
import { CaseAction, CaseReturnLink } from "@/components/case-study"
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
const ogImage = "/projects/hillstrom-ab-testing/og-conversion-lift.png"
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
    <section id={id} aria-labelledby={`${id}-heading`} className="case-section">
      <h2 id={`${id}-heading`}>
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
    <div role="region" aria-label={caption} tabIndex={0} className="case-table">
      <table>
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
      <main className="reading-text relative">
        <section className="relative bg-muted px-5 py-10 sm:px-6 md:py-12 lg:py-16">
          <div className="relative mx-auto max-w-6xl">
            <CaseReturnLink section="projects" />
            <p className="text-sm font-semibold tracking-[0.1em] text-primary uppercase">Data Science Case Study</p>
            <h1 className="mt-3 text-[clamp(2rem,4vw,3.25rem)]/[1.15] font-bold tracking-tight text-balance text-foreground">
              Hillstrom Marketing A/B/n Testing
            </h1>
            <p className="lead-text mt-5">
              Do promotional emails increase purchase conversion, and when are they worth the cost? I analyzed a
              randomized three-arm experiment to estimate causal effects and evaluate campaign economics.
            </p>
            <dl className="mt-7 grid gap-4 md:grid-cols-3">
              {headlineMetrics.map(({ value, label, context }) => (
                <div key={label} className="flex min-w-0 flex-col gap-2 rounded-xl border border-border bg-card p-5">
                  <dt className="metric-label order-2 text-foreground">
                    {label}
                    <span className="support-text mt-1 block text-muted-foreground">{context}</span>
                  </dt>
                  <dd className="metric-value order-1 text-primary">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="support-text mt-5 text-muted-foreground">
              2008 historical randomized experiment · Two-week outcomes · Financial contribution modeled, not observed profit.
            </p>
            <p className="mt-2 support-text text-primary">
              Python · SQL · A/B/n Testing · Statistical Inference · Causal Inference · Monte Carlo Simulation
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <CaseAction href={decisionBriefUrl} label="Business Decision Brief" icon={FileText} primary />
              <CaseAction href={repoUrl} label="GitHub Repository" icon={Github} />
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-[75rem] px-5 sm:px-6">
          <Section id="business-questions" title="Business Problem">
            <p className="max-w-[72ch] text-body-foreground">
              Campaign teams need to know whether sending an email leads to more purchases and whether the extra
              revenue can cover campaign costs. Random assignment helps estimate what the email adds compared with
              sending nothing, giving teams evidence for a rollout decision.
            </p>
          </Section>

          <Section id="results" title="Results & Statistical Findings">
            <article id="inference" aria-labelledby="inference-heading" className="grid scroll-mt-24 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-8">
              <div className="space-y-4">
                <h3 id="inference-heading" className="entry-title text-foreground">Purchase Conversion Lift</h3>
                <p className="text-body-foreground">
                  Compared with no email, assignment to the men’s or women’s merchandise email yielded an estimated
                  <strong className="text-foreground"> {(conversionEffects[0].estimate * 1000).toFixed(2)} and {(conversionEffects[1].estimate * 1000).toFixed(2)} additional buyers per 1,000 assigned</strong>, respectively.
                  The estimates concern assignment regardless of whether customers opened or read the email.
                </p>
                <ComparisonTable
                  caption="Historical conversion by randomized arm and absolute lift versus no-email control"
                  columns={["Experimental arm", "Conversion rate", "Absolute lift"]}
                  rows={conversionRows}
                />
                <p className="support-text text-body-foreground">
                  Percentage points (pp) are the difference between two percentages. Both effects versus
                  control were statistically significant after Holm correction (adjusted p &lt; 0.001).
                  Holm applies to the tests. The chart’s intervals are individual and do not provide
                  simultaneous coverage or adjust for multiple comparisons.
                </p>
              </div>
              <ConversionLiftFigure />
            </article>

            <article id="economics" aria-labelledby="economics-heading" className="mt-10 grid scroll-mt-24 gap-6 border-t border-border pt-9 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-8">
              <div className="space-y-4">
                <h3 id="economics-heading" className="entry-title text-foreground">Campaign Economics</h3>
                <p className="text-body-foreground">
                  <strong className="text-foreground">Historical revenue.</strong> The exploratory estimates compare
                  average spend with no email, include zero spenders, and carry sampling uncertainty.
                </p>
                <p className="text-body-foreground">
                  <strong className="text-foreground">Modeled scenario.</strong> Assume 10,000 comparable customers per strategy,
                  a 40% contribution margin, and $0.05 incremental email cost per customer. Fixed costs are excluded.
                </p>
                <ComparisonTable
                  caption="Historical incremental revenue and illustrative contribution and break-even estimates"
                  columns={["Metric", "Men’s email", "Women’s email"]}
                  rows={economicsRows}
                />
                <p className="support-text text-body-foreground">
                  Break-even is the per-customer email cost where modeled contribution reaches zero.
                  Modeled contribution depends on the assumed margin and email cost.
                </p>
              </div>
              <BreakEvenFigure />
            </article>
          </Section>

          <Section id="design-quality" title="Data & Methodology">
            <ul className="max-w-[72ch] list-disc space-y-3 pl-5 text-body-foreground marker:text-primary">
              <li><strong className="text-foreground">Design.</strong> The three-arm intention-to-treat analysis kept every customer in their randomized group.</li>
              <li><strong className="text-foreground">Data quality.</strong> Sample-ratio mismatch and pre-treatment balance checks passed. Independent Python and SQLite calculations reconciled assignment and purchase counts.</li>
              <li><strong className="text-foreground">Inference.</strong> I estimated absolute risk differences, used two-proportion score tests with Holm correction, and quantified uncertainty with Newcombe intervals. Supporting checks used Welch revenue intervals, bootstrap sensitivity, and covariate adjustment.</li>
              <li id="simulation" className="scroll-mt-24"><strong className="text-foreground">Simulation.</strong> Six synthetic scenarios with 2,000 repetitions each assessed false positives, family-wise error, estimator bias, and interval coverage. These checks characterize statistical behavior under specified assumptions. Campaign effectiveness and applicability to new audiences require separate evidence.</li>
            </ul>
          </Section>

          <Section id="recommendations" title="Business Insights & Recommendations">
            <ul className="max-w-[72ch] list-disc space-y-3 pl-5 text-body-foreground marker:text-primary">
              <li>Keep both strategies under consideration based on their positive historical conversion effects.</li>
              <li>Verify current incremental costs, margins, returns, fulfillment costs, and fixed campaign costs before rollout.</li>
              <li>Run a new randomized test with a current audience and a no-email holdout.</li>
              <li>Treat the modeled ranking as descriptive. It cannot establish statistical superiority between strategies.</li>
            </ul>
          </Section>

          <Section id="limitations" title="Limitations & Responsible Use">
            <ul className="max-w-[72ch] list-disc space-y-3 pl-5 text-body-foreground marker:text-primary">
              <li>The 2008 results may not generalize to current audiences. The analysis plan was written after the experiment and discloses prior exposure to an unverified approximate pooled conversion rate.</li>
              <li>Missing unique customer IDs prevented independent verification of customer uniqueness. Unsubscribes and other campaign guardrails were unavailable.</li>
              <li>The emails promoted men’s or women’s merchandise. These labels describe merchandise categories, independent of customer gender. The study had no direct confirmatory comparison between the strategies and validated no individualized targeting policy.</li>
              <li>Revenue was exploratory and financial assumptions hypothetical. The experiment did not observe actual profit or ROI.</li>
            </ul>
          </Section>

          <Section id="evidence" title="Project Resources">
            <div className="flex flex-wrap gap-3">
              <CaseAction href={decisionBriefUrl} label="Business Decision Brief" icon={FileText} primary />
              <CaseAction href={repoUrl} label="GitHub Repository" icon={Github} />
              <CaseAction href={primaryReportUrl} label="Primary Inference Report" icon={BarChart3} />
              <CaseAction href={businessImpactUrl} label="Business Impact Analysis" icon={BadgeDollarSign} />
              <CaseAction href={simulationReportUrl} label="Simulation Validation" icon={Beaker} />
              <CaseAction href={dataQualityUrl} label="Data Quality Audit" icon={FileCheck2} />
            </div>
            <ul className="support-text flex flex-wrap gap-x-5 gap-y-2">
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
