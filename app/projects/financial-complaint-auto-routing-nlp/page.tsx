import type { Metadata } from "next"
import type { ReactNode } from "react"
import { BarChart3, Blocks, CalendarRange, FileText, Github } from "lucide-react"
import { CaseAction } from "@/components/case-study"
import { Footer } from "@/components/footer"
import { Navbar } from "@/components/navbar"
import { percent, primaryRows, retrospective, routingMetrics, sharedBenchmark, sharedRows } from "./evaluation-results"
import { MisrouteRiskFigure, RoutingOutcomesFigure } from "./model-figures"

const caseStudyUrl = "/projects/financial-complaint-auto-routing-nlp";
const repoUrl =
  "https://github.com/rihua-tech/financial-complaint-auto-routing-nlp";
const reportUrl = `${repoUrl}/blob/main/Complaint_Routing_NLP_Report.pdf`;
const architectureUrl = `${repoUrl}#architecture`;
const architectureDiagramUrl = `${repoUrl}/blob/main/assets/architecture-overview.png`;
const sharedEvaluationUrl = `${repoUrl}/blob/main/reports/v1_v2_2024_comparison.md`;
const retrospectiveEvaluationUrl = `${repoUrl}/blob/main/reports/v2_2025_retrospective_results.md`;
const imageSrc =
  "/projects/financial-complaint-nlp-routing-architecture-v3.jpg";
const imageAlt =
  "Leakage-safe complaint-routing study comparing TF-IDF and DistilBERT on a shared 2024 benchmark, with model-specific routing, human review, and a 2025 retrospective cohort.";

const headlineMetrics = [
  { value: `${percent(3876, 9840)} → 0%`, label: "Normalized-text overlap", context: "Corrected evaluation split" },
  { value: sharedBenchmark.map(({ macroF1 }) => macroF1).join(" → "), label: "Macro F1", context: "Shared 2024 benchmark" },
  { value: primaryRows.toLocaleString("en-US"), label: "Complaint records", context: "2025 retrospective primary cohort" },
]

const technicalLinks = [
  { href: architectureDiagramUrl, label: "Original architecture diagram" },
  { href: `${repoUrl}/blob/main/reports/model_card.md`, label: "V1 model card" },
  { href: `${repoUrl}/blob/main/reports/v2_model_card.md`, label: "V2 model card" },
  { href: `${repoUrl}/blob/main/reports/figures/v1_v2_2025_primary_confusion_matrices.png`, label: "2025 confusion matrices" },
  { href: `${retrospectiveEvaluationUrl}#primary-category-level-routing-risk`, label: "Routing risk analysis" },
  { href: `${repoUrl}/blob/main/reports/results_summary.md`, label: "Results summary" },
  { href: `${repoUrl}/blob/main/reports/2025_holdout_results.md`, label: "V1 temporal holdout report" },
]

export const metadata: Metadata = {
  title: "Financial Complaint Auto-Routing with NLP | Rihua Van Steenburgh",
  description:
    "Case study of a leakage-safe CFPB complaint-routing project comparing a TF-IDF and Linear SVM benchmark with a frozen DistilBERT challenger and selective human-in-the-loop routing.",
  alternates: { canonical: caseStudyUrl },
  openGraph: {
    title: "Financial Complaint Auto-Routing with NLP",
    description:
      "Leakage-safe champion-challenger NLP study with model-specific selective routing and human review.",
    url: caseStudyUrl,
    images: [{ url: imageSrc, alt: imageAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Financial Complaint Auto-Routing with NLP",
    description:
      "TF-IDF and Linear SVM temporal benchmark compared with a frozen DistilBERT challenger.",
    images: [imageSrc],
  },
};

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

function ComparisonTable({ historical }: { historical: boolean }) {
  const models = historical ? sharedBenchmark : retrospective
  const evaluated = historical ? sharedRows : primaryRows
  const routing = models.map((model) => routingMetrics(model, evaluated))
  const rows = [
    { label: "Macro F1", values: models.map(({ macroF1 }) => macroF1) },
    ...(historical ? [{ label: "Accuracy", values: sharedBenchmark.map(({ accuracy }) => accuracy) }] : []),
    { label: "Routing Coverage", values: routing.map(({ coverage }) => coverage) },
    { label: "Routed Accuracy", values: routing.map(({ routedAccuracy }) => routedAccuracy) },
    { label: "Misroute Rate", values: routing.map(({ misrouteRate }) => misrouteRate) },
  ]

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <table className="w-full table-fixed border-collapse text-left text-sm">
        <caption className="sr-only">
          {historical ? "Shared 2024 benchmark, 6,609 complaints" : "2025 retrospective primary cohort, 30,156 complaints"}
        </caption>
        <thead className="bg-secondary/70 text-foreground">
          <tr>
            <th scope="col" className="w-[42%] px-2.5 py-2.5 sm:px-3">Metric</th>
            {sharedBenchmark.map(({ model, name }) => (
              <th key={model} scope="col" className="px-1.5 py-2.5 text-right sm:px-3">
                {model}
                {historical && <span className="block text-xs font-normal text-body-foreground">{name}</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border text-body-foreground">
          {rows.map(({ label, values }) => (
            <tr key={label} className={label === "Macro F1" ? "bg-primary/10 text-foreground" : undefined}>
              <th scope="row" className="px-2.5 py-2.5 font-medium sm:px-3">{label}</th>
              {values.map((value, i) => (
                <td key={sharedBenchmark[i].model} className="px-2.5 py-2.5 text-right font-mono sm:px-3">{value}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function FinancialComplaintNlpCaseStudyPage() {
  return (
    <>
      <Navbar />
      <main className="relative">
        <section id="summary" className="relative scroll-mt-24 px-4 pt-9 pb-6 sm:px-6 sm:pt-12 sm:pb-8">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(45,212,191,0.13),transparent_45%)]" />
          <div className="relative mx-auto max-w-6xl">
            <p className="font-mono text-xs tracking-[0.2em] text-primary uppercase">Data Science Case Study</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              Financial Complaint Auto-Routing with NLP
            </h1>
            <p className="mt-3 max-w-3xl text-lg leading-relaxed text-body-foreground">
              How can financial complaints be routed accurately without automating uncertain cases? I compared
              classical and transformer NLP models using leakage-safe evaluation and human-in-the-loop routing.
            </p>
            <dl className="mt-5 grid gap-2 sm:grid-cols-3">
              {headlineMetrics.map(({ value, label, context }) => (
                <div key={label} className="flex flex-wrap items-center gap-x-3 gap-y-0.5 rounded-xl border border-border bg-card/80 px-3 py-2.5 sm:flex-col sm:items-start sm:gap-1 sm:px-4 sm:py-3">
                  <dt className="order-2 text-sm font-medium text-foreground">
                    {label}
                    <span className="block text-xs font-normal text-muted-foreground">{context}</span>
                  </dt>
                  <dd className="order-1 shrink-0 text-2xl font-semibold tracking-tight whitespace-nowrap text-primary sm:text-xl md:text-2xl lg:text-3xl">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Offline evaluation · Eight CFPB product categories · Not a production deployment
            </p>
            <p id="technology" className="mt-2 scroll-mt-24 text-xs leading-relaxed text-primary/80">
              Python · scikit-learn · TF-IDF · Linear SVM · PyTorch · DistilBERT · Temporal Validation
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <CaseAction href={reportUrl} label="Full Project Report" icon={FileText} primary />
              <CaseAction href={repoUrl} label="GitHub Repository" icon={Github} />
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-[75rem] px-4 sm:px-6">
          <Section id="business-problem" title="Business Problem">
            <p className="max-w-3xl leading-relaxed text-body-foreground">
              Complaint teams must route unstructured narratives to the right product team, and wrong assignments can
              delay resolution. This eight-class decision-support workflow recommends a route only when the model
              clears its thresholds and intentionally sends uncertain cases to Human Review.{" "}
              <strong className="text-foreground">V1 remains the benchmark and V2 the frozen challenger.</strong>
            </p>
          </Section>

          <Section id="results" title="Results & Model Performance">
            <article id="models" aria-labelledby="models-heading" className="grid scroll-mt-24 gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-6">
              <div className="space-y-3">
                <h3 id="models-heading" className="text-xl font-semibold text-foreground">Shared 2024 Benchmark</h3>
                <p className="leading-relaxed text-body-foreground">
                  On the same 6,609 complaints, DistilBERT improved classification and recommended more routes.
                  Its routed accuracy was slightly lower and its misroute rate slightly higher.
                </p>
                <ComparisonTable historical />
                <p className="text-sm leading-relaxed text-body-foreground">
                  Macro F1 averages a score that balances precision and recall, giving each category equal weight.
                  Coverage is the share recommended for Auto-Route. Misroute rate is the share of those
                  recommendations that point to the wrong category.
                </p>
              </div>
              <RoutingOutcomesFigure />
            </article>

            <article id="retrospective" aria-labelledby="retrospective-heading" className="mt-6 grid scroll-mt-24 gap-4 border-t border-border pt-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-6">
              <div className="space-y-3">
                <h3 id="retrospective-heading" className="text-xl font-semibold text-foreground">2025 Retrospective Evaluation</h3>
                <p className="leading-relaxed text-body-foreground">
                  Both frozen models weakened on the 30,156-record primary cohort compared with 2024. V2 kept a
                  modest Macro F1 and coverage advantage but showed no routing-risk advantage.
                </p>
                <ComparisonTable historical={false} />
                <p className="text-sm leading-relaxed text-body-foreground">
                  V2 misrouted a higher share of Auto-Route recommendations for Debt Collection and Student Loan.
                  The aggregate scores hide this uneven risk.
                </p>
              </div>
              <MisrouteRiskFigure />
            </article>
          </Section>

          <Section id="data-design" title="Data & Methodology">
            <ul id="demonstrates" className="max-w-4xl scroll-mt-24 list-disc space-y-2 pl-5 leading-relaxed text-body-foreground marker:text-primary">
              <li><strong className="text-foreground">Leakage audit.</strong> Normalized text in 3,876 of 9,840 original test rows also appeared in training. I removed conflicting-label groups and repeated same-label extras. The original evaluation is superseded.</li>
              <li><strong className="text-foreground">Group-aware development.</strong> I kept normalized-text groups separate across folds. The corrected 26,433-row development and 6,609-row final-test partitions share no normalized text.</li>
              <li id="routing" className="scroll-mt-24"><strong className="text-foreground">Selective routing.</strong> Each model uses its own development-selected top-score and margin thresholds. These scores are uncalibrated signals, not confidence probabilities. Cases that fail either check go to Human Review.</li>
              <li><strong className="text-foreground">Temporal validation.</strong> Both frozen models used the same 2024 final test. The 2025 primary cohort excludes overlap with both 2024 partitions, conflicting-label groups, and repeated same-label extras.</li>
            </ul>
          </Section>

          <Section id="decision" title="Business Insights & Recommendations">
            <ul className="max-w-4xl list-disc space-y-2 pl-5 leading-relaxed text-body-foreground marker:text-primary">
              <li>Retain V1 as the temporally validated benchmark and V2 as the frozen challenger.</li>
              <li>Keep Human Review for uncertain cases and investigate category-level routing risks.</li>
              <li id="model-tradeoffs" className="scroll-mt-24">Weigh predictive performance alongside operating constraints. V2’s serialized artifact was about 79 times as large as V1’s.</li>
              <li>Require a new untouched future period before promoting V2 or changing either model or routing policy.</li>
            </ul>
          </Section>

          <Section id="limitations" title="Limitations & Responsible Use">
            <ul className="max-w-4xl list-disc space-y-2 pl-5 leading-relaxed text-body-foreground marker:text-primary">
              <li>Neither evaluation was a fresh V2 holdout. V1’s results on both samples were already known.</li>
              <li>Exact normalized-text checks miss some paraphrases. Historical sample representativeness, class imbalance, and small categories limit generalization.</li>
              <li>Model scores are uncalibrated. Routing cutoffs are project assumptions without stakeholder approval. DistilBERT truncates longer narratives at 256 tokens.</li>
              <li>There is no deployed prediction API, routing queue, monitoring, or approved policy. Operational use requires independent validation and privacy, fairness, security, compliance, and governance controls.</li>
            </ul>
          </Section>

          <Section id="evidence" title="Project Resources">
            <div className="flex flex-wrap gap-2">
              <CaseAction href={reportUrl} label="Full Project Report" icon={FileText} primary />
              <CaseAction href={repoUrl} label="GitHub Repository" icon={Github} />
              <CaseAction href={sharedEvaluationUrl} label="2024 Model Comparison" icon={BarChart3} />
              <CaseAction href={retrospectiveEvaluationUrl} label="2025 Temporal Evaluation" icon={CalendarRange} />
              <CaseAction href={architectureUrl} label="Model Architecture" icon={Blocks} />            </div>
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
