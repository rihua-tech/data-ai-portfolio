import type { Metadata } from "next"
import {
  BarChart3,
  CalendarRange,
  Database,
  FileText,
  Github,
  SearchCheck,
  Timer,
  TrendingUp,
} from "lucide-react"
import { Footer } from "@/components/footer"
import { Navbar } from "@/components/navbar"
import { Tag } from "@/components/Tag"
import {
  CaseAction,
  CaseBulletList,
  CaseSection,
  CaseSurface,
  FigurePanel,
  MetricGrid,
} from "@/components/case-study"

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

const technologies = [
  "Python",
  "pandas",
  "scikit-learn",
  "XGBoost",
  "Regression",
  "Time-Series Forecasting",
  "Temporal Validation",
  "pytest",
]

const recommendations = [
  "Use observed permit-type ranges to set broad applicant expectations, not individual issuance deadlines.",
  "Use weekly forecasts as one input to routine intake planning, then check holidays, closures, case mix, open work, and available capacity.",
  "Validate estimated project cost and other intake fields before operational use; permutation importance shows model reliance, not causation.",
  "Collect current intake data and run a new prospective validation before using either model in an operating workflow.",
]

const limitations = [
  "Study 2 was designed after the protected 2025 H1 Study 1 result and category errors were known. It was evaluated once on a different retrospective period, 2024 H2, with prior descriptive exposure.",
  "Only 2,458 of 2,777 holdout applications had valid issuance within 18 months. The regression does not estimate the probability of issuance.",
  "Permit type, class, ZIP, and estimated cost use a retrospective field-availability assumption; the snapshot does not prove those values were available or unchanged at intake.",
  "The 2025 forecasting backtest covers one year. Both qualifying peak weeks were underpredicted, and both historical baselines had lower peak-week MAE.",
  "These are completed historical analyses, not deployed production models or live operational forecasts.",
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

export default function SeattleBuildingPermitAnalyticsPage() {
  return (
    <>
      <Navbar />
      <main role="main" className="relative overflow-hidden">
        <section className="relative border-b border-border px-6 py-14 md:py-20">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(45,212,191,0.13),transparent_40%)]" />
          <div className="relative mx-auto max-w-6xl">
            <p className="font-mono text-xs tracking-[0.28em] text-primary uppercase">
              Data Science Case Study · Historical Analysis
            </p>
            <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-end">
              <div>
                <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-foreground md:text-6xl">
                  Seattle Building Permit Analytics
                </h1>
                <p className="mt-5 max-w-3xl text-lg leading-relaxed text-body-foreground">
                  A completed, reproducible study of permit processing time and weekly intake.
                  Chronological evaluation compared XGBoost with transparent historical baselines;
                  all reported forecasts are backtests, not live production outputs.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {technologies.map((technology) => (
                    <Tag key={technology}>{technology}</Tag>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <CaseAction href={repoUrl} label="GitHub Repository" icon={Github} primary />
                  <CaseAction
                    href={decisionBriefUrl}
                    label="Business Decision Brief"
                    icon={FileText}
                  />
                </div>
              </div>
              <CaseSurface className="border-primary/25 bg-primary/10">
                <p className="font-mono text-xs tracking-[0.2em] text-primary uppercase">
                  Evaluation boundary
                </p>
                <p className="mt-3 text-lg font-semibold text-foreground">
                  Retrospective and non-production
                </p>
                <p className="mt-2 text-sm leading-relaxed text-body-foreground">
                  Current data and a separate prospective validation are required before
                  operational use.
                </p>
              </CaseSurface>
            </div>
          </div>
        </section>

        <CaseSection
          eyebrow="Headline Evidence"
          title="Two decisions, evaluated against historical baselines"
          description="The source snapshot and accepted result artifacts provide the following fixed portfolio claims."
        >
          <MetricGrid
            metrics={[
              {
                value: "194,564",
                label: "Raw permit records",
                detail: "Fingerprint-verified Seattle snapshot with 41 fields.",
              },
              {
                value: "14.0%",
                label: "Lower regression MAE",
                detail: "XGBoost versus Permit-Type Median on the retrospective 2024 H2 holdout.",
              },
              {
                value: "25.7%",
                label: "Lower weekly forecast MAE",
                detail: "XGBoost versus Seasonal Naive across the 52-week historical 2025 backtest.",
              },
            ]}
          />
        </CaseSection>

        <CaseSection
          id="business-problem"
          eyebrow="Business Problem"
          title="Applicant expectations and intake planning"
          description="The analysis separated an individual permit-duration question from an aggregate weekly demand question."
        >
          <div className="grid gap-6 md:grid-cols-2">
            <CaseSurface>
              <Timer className="size-6 text-primary" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-semibold text-foreground">
                How long might issuance take?
              </h3>
              <p className="mt-3 leading-relaxed text-body-foreground">
                Estimate calendar days from accepted application to issuance for Building permits,
                while acknowledging right-censoring, applicant waiting, category variation, and an
                18-month evaluation window.
              </p>
            </CaseSurface>
            <CaseSurface>
              <CalendarRange className="size-6 text-primary" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-semibold text-foreground">
                How many applications may arrive next week?
              </h3>
              <p className="mt-3 leading-relaxed text-body-foreground">
                Forecast complete Monday–Sunday Building application counts for routine intake
                planning, without treating application volume alone as a staffing requirement.
              </p>
            </CaseSurface>
          </div>
        </CaseSection>

        <CaseSection
          id="data-methods"
          eyebrow="Data Cleaning & Feature Engineering"
          title="Point-in-time features with explicit maturity rules"
          description="The workflow audited one fingerprinted snapshot, rebuilt approved cleaning in memory, and controlled what information could exist at each prediction date."
        >
          <div className="grid gap-6 lg:grid-cols-3">
            <CaseSurface>
              <Database className="size-6 text-primary" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold text-foreground">Clean and reconcile</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-body-foreground sm:text-base">
                Parsed dates and project cost, reconciled 194,564 unique permit numbers, retained
                147,540 valid application events, classified issuance outcomes, and recorded an
                observation cutoff of December 1, 2026.
              </p>
            </CaseSurface>
            <CaseSurface>
              <SearchCheck className="size-6 text-primary" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold text-foreground">Prevent leakage</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-body-foreground sm:text-base">
                Training labels were admitted only when the full 18-month outcome window ended
                before the prediction date. Same-day and future workload events were excluded.
              </p>
            </CaseSurface>
            <CaseSurface>
              <TrendingUp className="size-6 text-primary" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold text-foreground">Engineer history</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-body-foreground sm:text-base">
                Calendar signals and shifted 7/30/90-day application and 30/90-day issuance windows
                were combined with permit attributes under a labeled retrospective
                field-availability assumption. Weekly forecasts used prior complete-week lags and
                rolling means.
              </p>
            </CaseSurface>
          </div>
        </CaseSection>

        <CaseSection
          id="regression"
          eyebrow="Regression"
          title="XGBoost improved holdout MAE, with category-level caveats"
          description="Study 2 scored 2,458 evaluable permits from 2,777 retrospective 2024 H2 applications. The actual median duration was 60.0 days; the median model prediction was 49.3 days."
        >
          <div className="overflow-x-auto rounded-2xl border border-border">
            <table className="w-full min-w-[38rem] border-collapse text-left">
              <thead className="bg-secondary/70 text-sm text-foreground">
                <tr>
                  <th className="px-5 py-4 font-semibold">Model</th>
                  <th className="px-5 py-4 font-semibold">MAE (days)</th>
                  <th className="px-5 py-4 font-semibold">Comparison</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-card/80 text-body-foreground">
                <tr>
                  <td className="px-5 py-4">Global Historical Median</td>
                  <td className="px-5 py-4 font-mono">79.7</td>
                  <td className="px-5 py-4">Transparent global baseline</td>
                </tr>
                <tr>
                  <td className="px-5 py-4">Permit-Type Median</td>
                  <td className="px-5 py-4 font-mono">65.8</td>
                  <td className="px-5 py-4">Primary historical baseline</td>
                </tr>
                <tr className="bg-primary/10 text-foreground">
                  <td className="px-5 py-4 font-semibold">XGBoost</td>
                  <td className="px-5 py-4 font-mono font-semibold text-primary">56.6</td>
                  <td className="px-5 py-4">14.0% lower MAE than Permit-Type Median</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-6">
            <FigurePanel
              src="/projects/seattle-building-permit-analytics/processing-time-by-permit-type.png"
              alt={coverAlt}
              width={1600}
              height={850}
              caption="Source-generated Study 2 chart. Bars compare historical actual medians with model-predicted medians by permit type; they are not individual prediction intervals."
            />
          </div>
        </CaseSection>

        <CaseSection
          id="validation"
          eyebrow="Temporal Validation"
          title="Model selection and final scoring stayed time-ordered"
        >
          <div className="grid gap-6 md:grid-cols-2">
            <CaseSurface>
              <p className="font-mono text-xs tracking-[0.2em] text-primary uppercase">
                Processing time
              </p>
              <h3 className="mt-3 text-xl font-semibold text-foreground">
                Historical medians remained real competitors
              </h3>
              <p className="mt-3 leading-relaxed text-body-foreground">
                Study 1 used rolling 2022 H1, 2022 H2, and 2023 H1 development folds and retained
                the Global Historical Median when calendar and workload models did not beat it.
                Its protected 2025 H1 result was reported rather than reframed. Study 2 then used a
                documented amendment and a different, retrospective 2024 H2 holdout.
              </p>
            </CaseSurface>
            <CaseSurface>
              <p className="font-mono text-xs tracking-[0.2em] text-primary uppercase">
                Weekly volume
              </p>
              <h3 className="mt-3 text-xl font-semibold text-foreground">
                Expanding-window backtesting
              </h3>
              <p className="mt-3 leading-relaxed text-body-foreground">
                Model selection used a rolling 2024 development backtest. The one-time 2025 final
                backtest refit the frozen configuration each week on an expanding history and
                compared the same 52 forecast dates with previous-week and fixed 52-week baselines.
              </p>
            </CaseSurface>
          </div>
        </CaseSection>

        <CaseSection
          id="forecasting"
          eyebrow="Time-Series Forecasting"
          title="Lower average weekly error, limited peak-week evidence"
          description="Across the 2025 historical backtest, XGBoost averaged a 13.2-application miss and 12.1% WAPE. The final week forecast was 97.6 applications versus 94 observed."
        >
          <div className="overflow-x-auto rounded-2xl border border-border">
            <table className="w-full min-w-[38rem] border-collapse text-left">
              <thead className="bg-secondary/70 text-sm text-foreground">
                <tr>
                  <th className="px-5 py-4 font-semibold">Model</th>
                  <th className="px-5 py-4 font-semibold">MAE (applications/week)</th>
                  <th className="px-5 py-4 font-semibold">WAPE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-card/80 text-body-foreground">
                <tr>
                  <td className="px-5 py-4">Naive</td>
                  <td className="px-5 py-4 font-mono">20.0</td>
                  <td className="px-5 py-4 font-mono">18.3%</td>
                </tr>
                <tr>
                  <td className="px-5 py-4">Seasonal Naive</td>
                  <td className="px-5 py-4 font-mono">17.7</td>
                  <td className="px-5 py-4 font-mono">16.2%</td>
                </tr>
                <tr className="bg-primary/10 text-foreground">
                  <td className="px-5 py-4 font-semibold">XGBoost</td>
                  <td className="px-5 py-4 font-mono font-semibold text-primary">13.2</td>
                  <td className="px-5 py-4 font-mono font-semibold text-primary">12.1%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-6">
            <FigurePanel
              src="/projects/seattle-building-permit-analytics/weekly-backtest-2025.png"
              alt="Actual weekly Seattle Building permit applications compared with XGBoost, naive, and seasonal naive historical backtest predictions across 2025."
              width={1920}
              height={800}
              caption="Source-generated 52-week historical backtest. XGBoost reduced overall MAE but underpredicted both qualifying peak weeks."
            />
          </div>
        </CaseSection>

        <CaseSection
          id="recommendations"
          eyebrow="Decision Guidance"
          title="Use the evidence within its operating boundary"
        >
          <div className="grid gap-6 lg:grid-cols-2">
            <CaseSurface>
              <h3 className="text-xl font-semibold text-foreground">Recommendations</h3>
              <div className="mt-5">
                <CaseBulletList items={recommendations} />
              </div>
            </CaseSurface>
            <FigurePanel
              src="/projects/seattle-building-permit-analytics/holdout-permutation-importance.png"
              alt="Permutation importance on the retrospective permit holdout measured as increase in XGBoost mean absolute error."
              width={1600}
              height={850}
              caption="Source-generated permutation importance. Estimated project cost produced the largest MAE increase when shuffled; this measures reliance, not causal importance."
            />
          </div>
        </CaseSection>

        <CaseSection
          id="limitations"
          eyebrow="Limitations"
          title="Historical evidence, not an operating guarantee"
        >
          <CaseSurface>
            <CaseBulletList items={limitations} />
          </CaseSurface>
        </CaseSection>

        <CaseSection
          id="evidence"
          eyebrow="Source Evidence"
          title="Inspect the accepted artifacts"
          description="Repository links point to the latest main-branch documentation used for this case study."
        >
          <CaseSurface className="border-primary/20 bg-primary/10">
            <div className="flex flex-wrap gap-3">
              <CaseAction href={repoUrl} label="GitHub Repository" icon={Github} primary />
              <CaseAction href={decisionBriefUrl} label="Business Decision Brief" icon={FileText} />
              <CaseAction href={study2ReportUrl} label="Regression Holdout Report" icon={BarChart3} />
              <CaseAction href={forecastReportUrl} label="Forecasting Report" icon={TrendingUp} />
              <CaseAction href={analysisPlanUrl} label="Locked Analysis Plan" icon={SearchCheck} />
            </div>
          </CaseSurface>
        </CaseSection>
      </main>
      <Footer />
    </>
  )
}
