import type { Metadata } from "next"
import {
  BadgeDollarSign,
  BarChart3,
  Beaker,
  FileCheck2,
  FileText,
  Github,
  Scale,
  ShieldCheck,
  Users,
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

const caseStudyUrl = "/projects/hillstrom-marketing-ab-testing"
const repoUrl = "https://github.com/rihua-tech/hillstrom-ab-testing"
const decisionBriefUrl = `${repoUrl}/blob/main/business-decision-brief.pdf`
const primaryReportUrl = `${repoUrl}/blob/main/reports/primary-inference.md`
const simulationReportUrl = `${repoUrl}/blob/main/reports/simulation-validation.md`
const businessImpactUrl = `${repoUrl}/blob/main/reports/business-impact-analysis.md`
const dataQualityUrl = `${repoUrl}/blob/main/reports/data-quality-audit.md`
const coverImage = "/projects/hillstrom-ab-testing/primary-conversion.svg"
const coverAlt =
  "Measured two-week purchase conversion effects for Mens and Womens email assignments versus no-email Control, with individual 95 percent Newcombe intervals."

const technologies = [
  "Python",
  "pandas",
  "SciPy",
  "statsmodels",
  "Randomized Experiments",
  "Causal Inference",
  "Holm Correction",
  "Monte Carlo Simulation",
]

const recommendations = [
  "Keep both email strategies under consideration because each produced a statistically supported historical conversion lift versus no-email Control.",
  "Have Finance verify incremental delivery cost, contribution margin after returns and fulfillment, and fixed campaign costs before choosing a rollout policy.",
  "Run a prospective randomized test on the current audience and creative before production rollout; historical transportability is not guaranteed.",
  "Treat the Mens-versus-Womens modeled ranking as descriptive because the confirmatory design tested each email against Control, not against the other email.",
]

const limitations = [
  "The source has no customer identifier. 420 duplicate-looking pre-treatment profile groups were retained, so customer uniqueness cannot be verified.",
  "Historical audience behavior, seasonality, creative, and deliverability may differ from current conditions.",
  "The primary intervals quantify sampling uncertainty for one historical effect; they are not guarantees or prediction intervals for future campaigns.",
  "Revenue was an exploratory outcome. Contribution margins and email costs were hypothetical, while actual fixed costs, accounting profit, and ROI were unobserved.",
  "The experiment did not validate an individualized targeting policy or a direct Mens-versus-Womens causal comparison.",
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
    images: [{ url: coverImage, alt: coverAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hillstrom Marketing A/B/n Testing & Causal Impact Analysis",
    description:
      "Holm-adjusted causal inference and Monte Carlo validation for a 64,000-customer randomized experiment.",
    images: [coverImage],
  },
}

export default function HillstromMarketingAbTestingPage() {
  return (
    <>
      <Navbar />
      <main role="main" className="relative overflow-hidden">
        <section className="relative border-b border-border px-6 py-14 md:py-20">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(45,212,191,0.13),transparent_40%)]" />
          <div className="relative mx-auto max-w-6xl">
            <p className="font-mono text-xs tracking-[0.28em] text-primary uppercase">
              Data Science Case Study · Experimentation & Causal Inference
            </p>
            <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-end">
              <div>
                <h1 className="max-w-5xl text-4xl font-bold tracking-tight text-foreground md:text-6xl">
                  Hillstrom Marketing A/B/n Testing & Causal Impact Analysis
                </h1>
                <p className="mt-5 max-w-3xl text-lg leading-relaxed text-body-foreground">
                  A reproducible analysis of a three-arm randomized email experiment, from data
                  quality and randomization checks through confirmatory conversion inference,
                  Monte Carlo validation, exploratory revenue effects, and conditional campaign
                  economics.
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
                  Interpretation boundary
                </p>
                <p className="mt-3 text-lg font-semibold text-foreground">
                  Effects measured; economics modeled
                </p>
                <p className="mt-2 text-sm leading-relaxed text-body-foreground">
                  Conversion is a randomized treatment effect. Financial contribution depends on
                  hypothetical costs and margins and is not observed profit or ROI.
                </p>
              </CaseSurface>
            </div>
          </div>
        </section>

        <CaseSection
          eyebrow="Experiment at a Glance"
          title="A three-arm randomized design with validated inference"
          description="All 64,000 customers were retained in the intention-to-treat analysis."
        >
          <MetricGrid
            metrics={[
              {
                value: "64,000",
                label: "Randomized customers",
                detail: "21,306 Control, 21,307 Mens email, and 21,387 Womens email.",
              },
              {
                value: "3",
                label: "Experimental arms",
                detail: "Two email assignments, each evaluated against shared no-email Control.",
              },
              {
                value: "2,000",
                label: "Simulation repetitions",
                detail: "Per scenario across six pre-specified Monte Carlo data-generating processes.",
              },
            ]}
          />
        </CaseSection>

        <CaseSection
          id="business-questions"
          eyebrow="Business Questions"
          title="From conversion lift to decision-ready economics"
        >
          <div className="grid gap-6 md:grid-cols-3">
            <CaseSurface>
              <Users className="size-6 text-primary" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold text-foreground">
                Do emails increase purchase conversion?
              </h3>
              <p className="mt-3 leading-relaxed text-body-foreground">
                Estimate absolute two-week intention-to-treat conversion effects for each email
                assignment versus Control.
              </p>
            </CaseSurface>
            <CaseSurface>
              <BadgeDollarSign className="size-6 text-primary" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold text-foreground">
                How much incremental revenue is associated?
              </h3>
              <p className="mt-3 leading-relaxed text-body-foreground">
                Measure exploratory revenue per randomized customer, including customers who spent
                zero, and assess bootstrap sensitivity.
              </p>
            </CaseSurface>
            <CaseSurface>
              <Scale className="size-6 text-primary" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold text-foreground">
                When might sending be worthwhile?
              </h3>
              <p className="mt-3 leading-relaxed text-body-foreground">
                Model conditional contribution and break-even email costs across explicit,
                hypothetical margin and delivery-cost scenarios.
              </p>
            </CaseSurface>
          </div>
        </CaseSection>

        <CaseSection
          id="design-quality"
          eyebrow="Design & Data Quality"
          title="Randomization checks passed; one identity limitation remained"
          description="The workflow verified provenance and schema before any arm-level outcome analysis, then reconciled assignment counts independently in SQLite."
        >
          <div className="grid gap-6 lg:grid-cols-2">
            <CaseSurface>
              <FileCheck2 className="size-6 text-primary" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-semibold text-foreground">Quality gates</h3>
              <div className="mt-5">
                <CaseBulletList
                  items={[
                    "Checksum and 12-field schema matched; all 64,000 records were retained.",
                    "Assignment and conversion fields had zero missing or invalid values.",
                    "Sample-ratio mismatch test passed: χ² = 0.203, p = 0.904.",
                    "All 42 signed standardized mean differences were below the 0.10 review threshold; the largest absolute value was 0.0169.",
                    "Python and SQLite counts matched exactly across all three arms.",
                  ]}
                />
              </div>
            </CaseSurface>
            <CaseSurface className="border-amber-500/25 bg-amber-500/5">
              <ShieldCheck className="size-6 text-amber-300" aria-hidden="true" />
              <h3 className="mt-4 text-xl font-semibold text-foreground">Accepted review item</h3>
              <p className="mt-3 leading-relaxed text-body-foreground">
                The source CSV contains no unique customer ID. Exact matches across eight
                pre-treatment fields produced 420 duplicate-looking groups covering 8,211 records.
                These are equal profiles, not verified duplicate customers, so the documented
                decision was to retain all observations and carry the limitation forward.
              </p>
            </CaseSurface>
          </div>
        </CaseSection>

        <CaseSection
          id="inference"
          eyebrow="Statistical Inference"
          title="Both email assignments increased conversion versus Control"
          description="Individual 95% Newcombe confidence intervals quantify uncertainty in each absolute conversion difference. Holm correction applies only to the two confirmatory score-test p-values."
        >
          <div className="overflow-x-auto rounded-2xl border border-border">
            <table className="w-full min-w-[48rem] border-collapse text-left">
              <thead className="bg-secondary/70 text-sm text-foreground">
                <tr>
                  <th className="px-5 py-4 font-semibold">Contrast</th>
                  <th className="px-5 py-4 font-semibold">Conversion effect</th>
                  <th className="px-5 py-4 font-semibold">Individual 95% CI</th>
                  <th className="px-5 py-4 font-semibold">Holm-adjusted p</th>
                  <th className="px-5 py-4 font-semibold">Incremental / 1,000</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-card/80 text-body-foreground">
                <tr>
                  <td className="px-5 py-4 font-medium text-foreground">Mens − Control</td>
                  <td className="px-5 py-4 font-mono text-primary">+0.6805 pp</td>
                  <td className="px-5 py-4 font-mono">[+0.5014, +0.8641]</td>
                  <td className="px-5 py-4 font-mono">3.05 × 10⁻¹³</td>
                  <td className="px-5 py-4 font-mono">+6.805</td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-medium text-foreground">Womens − Control</td>
                  <td className="px-5 py-4 font-mono text-primary">+0.3111 pp</td>
                  <td className="px-5 py-4 font-mono">[+0.1502, +0.4745]</td>
                  <td className="px-5 py-4 font-mono">0.000157</td>
                  <td className="px-5 py-4 font-mono">+3.111</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-6">
            <FigurePanel
              src="/projects/hillstrom-ab-testing/primary-conversion.svg"
              alt={coverAlt}
              width={860}
              height={235}
              caption="Source-generated confirmatory effect chart. Values are measured absolute conversion effects in percentage points versus no-email Control, with individual Newcombe intervals."
            />
          </div>
        </CaseSection>

        <CaseSection
          id="simulation"
          eyebrow="Monte Carlo Validation"
          title="Six synthetic scenarios tested estimator behavior"
          description="Each scenario used 64,000 simulated customers and 2,000 repetitions with a fixed master seed. These diagnostics validate implementation behavior under specified data-generating processes—not business value or external validity."
        >
          <div className="grid gap-6 md:grid-cols-3">
            <CaseSurface>
              <Beaker className="size-6 text-primary" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold text-foreground">A/A error control</h3>
              <p className="mt-3 leading-relaxed text-body-foreground">
                Three unadjusted A/A scenarios and one adjusted A/A scenario checked comparison-level
                false-positive rates and family-wise error under the shared Control dependence.
              </p>
            </CaseSurface>
            <CaseSurface>
              <BarChart3 className="size-6 text-primary" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold text-foreground">Known-effect recovery</h3>
              <p className="mt-3 leading-relaxed text-body-foreground">
                A known-effect scenario checked risk-difference bias and Newcombe interval coverage;
                recorded diagnostics passed their Monte Carlo tolerance rules.
              </p>
            </CaseSurface>
            <CaseSurface>
              <ShieldCheck className="size-6 text-primary" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold text-foreground">Adjusted inference</h3>
              <p className="mt-3 leading-relaxed text-body-foreground">
                A predictive-covariate scenario checked fully interacted Lin/HC3 bias, coverage, and
                precision. Adjusted analyses remained secondary to the locked unadjusted tests.
              </p>
            </CaseSurface>
          </div>
        </CaseSection>

        <CaseSection
          id="economics"
          eyebrow="Campaign Economics"
          title="Measured outcomes and modeled financial scenarios stay separate"
          description="The experiment directly measured conversion and customer revenue. Contribution scenarios then applied hypothetical margins and email costs; they are not observed profit or ROI."
        >
          <div className="grid gap-6 lg:grid-cols-2">
            <CaseSurface>
              <p className="font-mono text-xs tracking-[0.2em] text-primary uppercase">
                Measured historical outcomes
              </p>
              <h3 className="mt-3 text-xl font-semibold text-foreground">
                Conversion and exploratory revenue
              </h3>
              <p className="mt-3 leading-relaxed text-body-foreground">
                Mens email increased revenue by $0.7698 per randomized customer (individual Welch
                95% CI $0.4851 to $1.0545). Womens email increased it by $0.4244 (CI $0.1690 to
                $0.6799). Both exploratory comparisons passed their secondary Holm correction, and
                2,000-resample bootstrap intervals were similar.
              </p>
            </CaseSurface>
            <CaseSurface className="border-primary/25 bg-primary/10">
              <p className="font-mono text-xs tracking-[0.2em] text-primary uppercase">
                Modeled decision scenarios
              </p>
              <h3 className="mt-3 text-xl font-semibold text-foreground">
                Conditional contribution, not profit
              </h3>
              <p className="mt-3 leading-relaxed text-body-foreground">
                At an illustrative 40% contribution margin and $0.05 email cost for 10,000 comparable
                customers, modeled net contribution was $2,579 for Mens and $1,198 for Womens.
                These values depend on hypothetical inputs, omit fixed costs, and do not establish
                accounting profitability or future campaign performance.
              </p>
            </CaseSurface>
          </div>
          <div className="mt-6 grid gap-6 xl:grid-cols-2">
            <FigurePanel
              src="/projects/hillstrom-ab-testing/secondary-revenue.svg"
              alt="Exploratory incremental revenue per randomized customer for Mens and Womens email assignments versus Control, with Welch and bootstrap confidence intervals."
              width={860}
              height={309}
              caption="Source-generated exploratory revenue effects. Revenue includes zero spenders and is distinct from profit."
            />
            <FigurePanel
              src="/projects/hillstrom-ab-testing/break-even-email-cost.svg"
              alt="Modeled break-even incremental email cost per targeted customer across hypothetical contribution margins for both email strategies."
              width={860}
              height={383}
              caption="Source-generated scenario chart. Break-even costs are modeled from hypothetical contribution margins and accepted revenue-effect intervals; they are not observed campaign costs."
            />
          </div>
        </CaseSection>

        <CaseSection
          id="recommendations"
          eyebrow="Decision Guidance"
          title="Validate current economics before rollout"
        >
          <CaseSurface>
            <CaseBulletList items={recommendations} />
          </CaseSurface>
        </CaseSection>

        <CaseSection
          id="limitations"
          eyebrow="Limitations"
          title="What the historical experiment cannot establish"
        >
          <CaseSurface>
            <CaseBulletList items={limitations} />
          </CaseSurface>
        </CaseSection>

        <CaseSection
          id="evidence"
          eyebrow="Source Evidence"
          title="Inspect the accepted artifacts"
          description="Repository links point to the latest main-branch reports used for this case study."
        >
          <CaseSurface className="border-primary/20 bg-primary/10">
            <div className="flex flex-wrap gap-3">
              <CaseAction href={repoUrl} label="GitHub Repository" icon={Github} primary />
              <CaseAction href={decisionBriefUrl} label="Business Decision Brief" icon={FileText} />
              <CaseAction href={dataQualityUrl} label="Data Quality Audit" icon={FileCheck2} />
              <CaseAction href={primaryReportUrl} label="Primary Inference" icon={BarChart3} />
              <CaseAction href={simulationReportUrl} label="Simulation Validation" icon={Beaker} />
              <CaseAction href={businessImpactUrl} label="Business Impact Analysis" icon={BadgeDollarSign} />
            </div>
          </CaseSurface>
        </CaseSection>
      </main>
      <Footer />
    </>
  )
}
