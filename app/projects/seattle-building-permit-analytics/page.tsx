import type { Metadata } from "next"
import type { ReactNode } from "react"
import { BarChart3, FileText, Github, SearchCheck, TrendingUp } from "lucide-react"
import { CaseAction } from "@/components/case-study"
import { Footer } from "@/components/footer"
import { Navbar } from "@/components/navbar"
import { PermitCategoryFigure, WeeklyBacktestFigure } from "./model-figures"

const caseStudyUrl = "/projects/seattle-building-permit-analytics"
const repoUrl = "https://github.com/rihua-tech/permit-processing-analytics"
const decisionBriefUrl = `${repoUrl}/blob/main/reports/decision_brief.pdf`
const study2ReportUrl = `${repoUrl}/blob/main/reports/study2/final_report.md`
const forecastReportUrl = `${repoUrl}/blob/main/reports/phase4/final_report.md`
const analysisPlanUrl = `${repoUrl}/blob/main/analysis_plan.md`
const coverImage =
  "/projects/seattle-building-permit-analytics/processing-time-by-permit-type.png"
const coverAlt =
  "Historical actual and XGBoost-predicted median Seattle building permit processing time by permit type on the retrospective 2024 H2 holdout."

const headlineMetrics = [
  { value: "194,564", label: "Historical permit records", context: "Original dataset" },
  { value: "14.0%", label: "Lower processing-time MAE", context: "vs. Permit-Type Median" },
  { value: "25.7%", label: "Lower weekly forecast MAE", context: "vs. Seasonal Naive" },
]

const regressionRows = [
  { name: "Global Historical Median", mae: "79.7" },
  { name: "Permit-Type Median", mae: "65.8" },
  { name: "XGBoost", mae: "56.6" },
]
const forecastRows = [
  { name: "Naive", detail: "Previous week", mae: "20.0", wape: "18.3%" },
  { name: "Seasonal Naive", detail: "52 weeks earlier", mae: "17.7", wape: "16.2%" },
  { name: "XGBoost", mae: "13.2", wape: "12.1%" },
]

export const metadata: Metadata = {
  title: "Seattle Building Permit Analytics | Rihua Van Steenburgh",
  description:
    "Data science case study using temporal validation, XGBoost regression, and weekly forecasting to analyze Seattle building permit processing time and application volume.",
  alternates: { canonical: caseStudyUrl },
  openGraph: {
    title: "Seattle Building Permit Analytics",
    description:
      "Historical permit processing-time regression and weekly intake forecasting with temporal validation and baseline comparisons.",
    url: caseStudyUrl,
    images: [{ url: coverImage, alt: coverAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Seattle Building Permit Analytics",
    description:
      "XGBoost regression and time-series forecasting evaluated against historical baselines.",
    images: [coverImage],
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
  maeUnit,
  rows,
}: {
  caption: string
  maeUnit: string
  rows: Array<{ name: string; detail?: string; mae: string; wape?: string }>
}) {
  const showWape = rows.some((row) => row.wape !== undefined)
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <table className="w-full table-fixed border-collapse text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-secondary/70 text-foreground">
          <tr>
            <th scope="col" className={showWape ? "w-[46%] px-2.5 py-2.5 sm:px-3" : "w-[66%] px-2.5 py-2.5 sm:px-3"}>Model</th>
            <th scope="col" className="px-2.5 py-2.5 text-right sm:px-3">
              MAE<span className="block text-xs font-normal text-body-foreground">{maeUnit}</span>
            </th>
            {showWape && <th scope="col" className="w-[23%] px-2.5 py-2.5 text-right sm:px-3">WAPE</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-border text-body-foreground">
          {rows.map(({ name, detail, mae, wape }) => (
            <tr key={name} className={name === "XGBoost" ? "bg-primary/10 text-foreground" : undefined}>
              <th scope="row" className="px-2.5 py-2.5 font-medium sm:px-3">
                {name}
                {detail && <span className="block text-xs font-normal text-muted-foreground">{detail}</span>}
              </th>
              <td className="px-2.5 py-2.5 text-right font-mono sm:px-3">{mae}</td>
              {showWape && <td className="px-2.5 py-2.5 text-right font-mono sm:px-3">{wape}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function SeattleBuildingPermitAnalyticsPage() {
  return (
    <>
      <Navbar />
      <main className="relative">
        <section className="relative px-4 pt-9 pb-6 sm:px-6 sm:pt-12 sm:pb-8">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(45,212,191,0.13),transparent_45%)]" />
          <div className="relative mx-auto max-w-6xl">
            <p className="font-mono text-xs tracking-[0.2em] text-primary uppercase">Data Science Case Study</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              Seattle Building Permit Analytics
            </h1>
            <p className="mt-3 max-w-3xl text-lg leading-relaxed text-body-foreground">
              How long might a permit take, and how many applications could arrive next week?
              I tested XGBoost against historical baselines to support applicant guidance and intake planning.
            </p>
            <dl className="mt-5 grid gap-2 sm:grid-cols-3">
              {headlineMetrics.map(({ value, label, context }) => (
                <div key={label} className="flex items-center gap-x-3 rounded-xl border border-border bg-card/80 px-3 py-2.5 sm:flex-col sm:items-start sm:gap-1 sm:px-4 sm:py-3">
                  <dt className="order-2 text-sm font-medium text-foreground">
                    {label}
                    {context && <span className="block text-xs font-normal text-muted-foreground">{context}</span>}
                  </dt>
                  <dd className="order-1 shrink-0 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Historical evaluation only. Mean absolute error (MAE) is the average absolute difference
              between predictions and actual values.
            </p>
            <p className="mt-2 text-xs leading-relaxed text-primary/80">
              Python · pandas · scikit-learn · XGBoost · Time Series Forecasting · Temporal Validation
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <CaseAction href={decisionBriefUrl} label="Business Decision Brief" icon={FileText} primary />
              <CaseAction href={repoUrl} label="GitHub Repository" icon={Github} />
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-[75rem] px-4 sm:px-6">
          <Section id="business-problem" title="Business Problem">
            <p className="max-w-3xl leading-relaxed text-body-foreground">
              Applicants need realistic timelines from permit acceptance to issuance. Permit teams need weekly intake
              estimates for routine planning. Elapsed time can include applicant delays, and intake alone cannot
              determine staffing needs.
            </p>
          </Section>

          <Section id="results" title="Results & Model Performance">
            <article id="regression" aria-labelledby="regression-heading" className="grid scroll-mt-24 gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-6">
              <div className="space-y-3">
                <h3 id="regression-heading" className="text-xl font-semibold text-foreground">Permit Processing Time Prediction</h3>
                <p className="leading-relaxed text-body-foreground">
                  On Study 2’s 2024 H2 holdout, XGBoost averaged a <strong>56.6-day miss</strong>.
                  The observed median was 60.0 days, while the median prediction was 49.3 days.
                </p>
                <ComparisonTable caption="Study 2 holdout comparison" maeUnit="calendar days" rows={regressionRows} />
                <p className="text-sm leading-relaxed text-body-foreground">
                  XGBoost beat both baselines for Addition/Alteration and New permits. The permit-type median
                  was more accurate for Temporary and Tenant Improvement permits. Small samples limit some category comparisons.
                </p>
              </div>
              <PermitCategoryFigure />
            </article>

            <article id="forecasting" aria-labelledby="forecasting-heading" className="mt-6 grid scroll-mt-24 gap-4 border-t border-border pt-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-6">
              <div className="space-y-3">
                <h3 id="forecasting-heading" className="text-xl font-semibold text-foreground">Weekly Application Volume Forecasting</h3>
                <p className="leading-relaxed text-body-foreground">
                  XGBoost missed by <strong>13.2 applications</strong> per week on average.
                  WAPE expresses total absolute misses as a percentage of total applications received.
                  The final week’s forecast was 97.6 versus 94 observed.
                </p>
                <ComparisonTable caption="2025 forecasting backtest comparison, MAE in applications per week" maeUnit="apps/week" rows={forecastRows} />
                <p className="text-sm leading-relaxed text-body-foreground">
                  XGBoost underpredicted both qualifying peak weeks. Both baselines had lower peak-week error,
                  and one backtest year gives limited evidence for surge planning.
                </p>
              </div>
              <WeeklyBacktestFigure />
            </article>
          </Section>

          <Section id="data-methods" title="Data & Methodology">
            <ul className="max-w-4xl list-disc space-y-2 pl-5 leading-relaxed text-body-foreground marker:text-primary">
              <li><strong className="text-foreground">Data and features.</strong> In Python, I cleaned dates and costs and retained 147,540 valid application events. Regression used calendar, permit attributes, and prior workload signals. Weekly forecasts used lags and rolling averages from completed weeks.</li>
              <li id="validation" className="scroll-mt-24"><strong className="text-foreground">Regression validation.</strong> Study 1’s ML candidates did not beat the global median in development, so that baseline went to the protected early-2025 test. Study 2 selected XGBoost on 2022 folds and scored it once on a separate retrospective July–December 2024 holdout. Training admitted only labels whose 18-month outcome window had fully elapsed before prediction.</li>
              <li><strong className="text-foreground">Forecast validation.</strong> Model selection used a rolling 2024 backtest. The fixed configuration refit each week on expanding history in the 2025 backtest, using the same forecast dates as both baselines.</li>
            </ul>
          </Section>

          <Section id="recommendations" title="Business Insights & Recommendations">
            <ul className="max-w-4xl list-disc space-y-2 pl-5 leading-relaxed text-body-foreground marker:text-primary">
              <li>Use observed ranges by permit type for broad applicant guidance. Keep individual issuance dates out of commitments.</li>
              <li>Use weekly forecasts for routine intake planning alongside holidays, closures, case complexity, backlog, and capacity.</li>
              <li>Verify intake fields and validate both models prospectively with current data before operational use.</li>
            </ul>
          </Section>

          <Section id="limitations" title="Limitations & Responsible Use">
            <ul className="max-w-4xl list-disc space-y-2 pl-5 leading-relaxed text-body-foreground marker:text-primary">
              <li>Study 2 followed Study 1’s results, and earlier descriptive summaries included its holdout. Forecast-period aggregates had also been published before final scoring.</li>
              <li>Regression evaluated 2,458 of 2,777 applications with valid issuance within 18 months. It does not estimate the chance of issuance.</li>
              <li>The retrospective analysis assumes permit type, class, ZIP, and estimated cost were available at intake. The snapshot cannot confirm those values or rule out later revisions.</li>
            </ul>
          </Section>

          <Section id="evidence" title="Project Resources">
            <div className="flex flex-wrap gap-2">
              <CaseAction href={decisionBriefUrl} label="Business Decision Brief" icon={FileText} primary />
              <CaseAction href={repoUrl} label="GitHub Repository" icon={Github} />
              <CaseAction href={study2ReportUrl} label="Regression Holdout Report" icon={BarChart3} />
              <CaseAction href={forecastReportUrl} label="Forecasting Report" icon={TrendingUp} />
              <CaseAction href={analysisPlanUrl} label="Analysis Plan" icon={SearchCheck} />
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              <a
                href={`${repoUrl}/blob/main/reports/study2/holdout_permutation_importance.png`}
                className="font-medium text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                Permutation importance chart
              </a>
              {" "}in the technical report shows which inputs the model relied on most.
            </p>
          </Section>
        </div>
      </main>
      <Footer />
    </>
  )
}
