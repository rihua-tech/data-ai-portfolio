import type { Metadata } from "next"
import type { ReactNode } from "react"
import { BarChart3, Blocks, ExternalLink, Github, Server } from "lucide-react"
import { CaseAction } from "@/components/case-study"
import { Footer } from "@/components/footer"
import { Navbar } from "@/components/navbar"
import { fixture, hybrid, percent, strategies, unsupportedAnswers } from "./evaluation-results"
import { AbstentionFixFigure, AnswerOutcomesFigure, ArchitectureFlowFigure, RecallFigure } from "./model-figures"

const caseStudyUrl = "/projects/civiclens-rag-nyc311"
const repoUrl = "https://github.com/rihua-tech/civiclens-rag-nyc311"
const liveDemoUrl = "https://civiclens-rag-nyc311.vercel.app"
const evaluationUrl = `${repoUrl}/blob/main/docs/evaluation-p0-report.md`
const architectureUrl = `${repoUrl}/blob/main/docs/architecture.md`
const deploymentUrl = `${repoUrl}/blob/main/docs/deployment.md`
const imageSrc = "/projects/civiclens-rag-nyc311-hosted-v2.jpg"
const imageAlt =
  "CivicLens hosted hybrid RAG workflow showing curated NYC 311 sources, pgvector retrieval, grounded cited answers, bounded analytics, and measured evaluation results."

const semantic = strategies[0]

const headlineMetrics = [
  { value: `${percent(semantic.recall, 1)} → ${percent(hybrid.recall, 1)}`, label: "Recall@5", context: `Semantic → hybrid retrieval (n=${fixture.retrieval})` },
  { value: `${fixture.abstain} / ${fixture.abstain}`, label: "Expected abstentions", context: "Out-of-scope questions declined" },
  { value: `${hybrid.validCitations} / ${fixture.retrieval}`, label: "Valid citation IDs", context: "Hybrid retrieval + OpenAI run" },
]

const strategyRows = strategies.map(({ name, recall, falseAbstentions, validCitations, ...rest }) => ({
  label: name,
  highlight: "highlight" in rest,
  values: [percent(recall), percent(falseAbstentions / fixture.answerable), percent(validCitations / fixture.retrieval)],
}))

const safetyRows = [
  { label: "Citation ID validity", values: [`${hybrid.validCitations} / ${fixture.retrieval}`] },
  { label: "Unsupported answers", values: [`${unsupportedAnswers} / ${fixture.total}`] },
]

const technicalLinks = [
  { label: "Architecture diagram", href: `${repoUrl}/blob/main/docs/assets/civiclens-rag-architecture-overview.jpg` },
  { label: "Hosted screenshots", href: `${repoUrl}/tree/main/docs/screenshots` },
  { label: "Earlier evaluation (August 2026, superseded metric definitions)", href: `${repoUrl}/blob/main/docs/evaluation-report.md` },
]

export const metadata: Metadata = {
  title: "CivicLens RAG — NYC 311 Operations Copilot | Rihua Van Steenburgh",
  description:
    "Applied AI case study: a hybrid RAG copilot for NYC 311 documentation with validated citations and safe abstention, evaluated on a 24-question local benchmark.",
  alternates: {
    canonical: caseStudyUrl,
  },
  openGraph: {
    title: "CivicLens RAG — NYC 311 Operations Copilot",
    description:
      "Hybrid RAG copilot with validated citations, safe abstention, and bounded analytics, evaluated on a 24-question local benchmark.",
    url: caseStudyUrl,
    images: [
      {
        url: imageSrc,
        alt: imageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CivicLens RAG — NYC 311 Operations Copilot",
    description:
      "Hybrid RAG copilot with validated citations and safe abstention, evaluated on a 24-question local benchmark.",
    images: [imageSrc],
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
  columns: ReadonlyArray<{ label: string; detail?: string }>
  rows: Array<{ label: string; values: string[]; highlight?: boolean }>
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <table className="w-full table-fixed border-collapse text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-secondary/70 text-xs text-foreground hyphens-auto sm:text-sm">
          <tr>
            {columns.map(({ label, detail }, index) => (
              <th
                key={label}
                scope="col"
                className={index > 0 ? "px-1.5 py-2.5 text-right sm:px-3" : `${columns.length > 2 ? "w-[31%]" : "w-[62%]"} px-2.5 py-2.5 sm:px-3`}
              >
                {label}
                {detail && <span className="block text-xs font-normal text-body-foreground">{detail}</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border text-body-foreground">
          {rows.map(({ label, values, highlight }) => (
            <tr key={label} className={highlight ? "bg-primary/10 text-foreground" : undefined}>
              <th scope="row" className="px-2.5 py-2.5 font-medium sm:px-3">{label}</th>
              {values.map((value, i) => (
                <td key={columns[i + 1].label} className="px-1.5 py-2.5 text-right font-mono sm:px-3">{value}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function CivicLensRagCaseStudyPage() {
  return (
    <>
      <Navbar />
      <main className="relative">
        <section id="summary" className="relative scroll-mt-24 px-4 pt-9 pb-6 sm:px-6 sm:pt-12 sm:pb-8">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(45,212,191,0.13),transparent_45%)]" />
          <div className="relative mx-auto max-w-6xl">
            <p className="font-mono text-xs tracking-[0.2em] text-primary uppercase">Applied AI Case Study</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              CivicLens RAG Operations Copilot
            </h1>
            <p className="mt-3 max-w-3xl text-lg leading-relaxed text-body-foreground">
              Can an AI assistant answer NYC 311 operations questions with traceable sources — and decline when the
              evidence isn’t there? I built a hybrid RAG copilot with validated citations, safe abstention, and
              bounded analytics, and evaluated it on a 24-question benchmark.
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
              November 2026 local evaluation · 24-question benchmark · Hosted demo not evaluated
            </p>
            <p className="mt-2 text-xs leading-relaxed text-primary/80">
              Python · FastAPI · PostgreSQL + pgvector · Hybrid Search (RRF) · OpenAI API · LangGraph (optional) · Next.js
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <CaseAction href={liveDemoUrl} label="Live Demo" icon={ExternalLink} primary />
              <CaseAction href={repoUrl} label="GitHub Repository" icon={Github} />
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-[75rem] px-4 sm:px-6">
          <Section id="business-problem" title="Business Problem">
            <p id="overview" className="max-w-3xl scroll-mt-24 leading-relaxed text-body-foreground">
              Operations staff and analysts rely on long procedural documentation. An ungrounded LLM can answer their questions confidently and still be wrong. CivicLens aims to
              answer documentation questions with traceable citations, decline questions the evidence can’t support,
              and send approved data questions to bounded read-only tools. It is a portfolio project, not a live NYC
              municipal service.
            </p>
          </Section>

          <Section id="results" title="Results & Evaluation">
            <article id="evaluation" aria-labelledby="evaluation-heading" className="grid scroll-mt-24 gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-6">
              <div className="space-y-3">
                <h3 id="evaluation-heading" className="text-xl font-semibold text-foreground">Retrieval Strategy Comparison</h3>
                <p className="leading-relaxed text-body-foreground">
                  Hybrid retrieval found the most labeled evidence: <strong className="text-foreground">{percent(hybrid.recall)} Recall@5</strong>,
                  versus {percent(semantic.recall)} for semantic search alone. Adding a reranker did not improve recall on this benchmark.
                </p>
                <ComparisonTable
                  caption="Retrieval strategies in the November 2026 local OpenAI run"
                  columns={[
                    { label: "Strategy" },
                    { label: "Recall@5", detail: `n=${fixture.retrieval}` },
                    { label: "False abstention", detail: `n=${fixture.answerable}` },
                    { label: "Citation ID validity", detail: `n=${fixture.retrieval}` },
                  ]}
                  rows={strategyRows}
                />
                <p className="text-sm leading-relaxed text-body-foreground">
                  Recall@5 is the share of labeled relevant document sections found in the top five results,
                  averaged equally across questions. It was identical in the real-local run because retrieval doesn’t depend on the
                  answer generator. With {fixture.retrieval} questions, the differences are descriptive, not statistically significant.
                </p>
              </div>
              <RecallFigure />
            </article>

            <article id="failure-analysis" aria-labelledby="safety-heading" className="mt-6 grid scroll-mt-24 gap-4 border-t border-border pt-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-6">
              <div className="space-y-3">
                <h3 id="safety-heading" className="text-xl font-semibold text-foreground">Answer Safety & Grounding</h3>
                <p className="leading-relaxed text-body-foreground">
                  With hybrid retrieval and OpenAI answers, CivicLens declined all six out-of-scope questions and answered
                  17 of 18 answerable ones. The one false abstention, counted as an error, was a prompt-injection question
                  that the cited documentation could have rebutted.
                </p>
                <ComparisonTable
                  caption="Hybrid retrieval and OpenAI answer safety results"
                  columns={[{ label: "Metric" }, { label: "Result" }]}
                  rows={safetyRows}
                />
                <p className="text-sm leading-relaxed text-body-foreground">
                  A citation ID is valid when it points to retrieved evidence; the one miss was that abstention. An
                  unsupported answer responds to a question that should be declined, or lacks valid retrieved evidence.
                </p>
                <p className="text-sm leading-relaxed text-body-foreground">
                  The abstention fix deliberately traded some coverage for safety: on the offline profile, it eliminated
                  unsupported answers but added one false abstention.
                </p>
              </div>
              <div className="grid min-w-0 gap-4 self-start">
                <AnswerOutcomesFigure />
                <AbstentionFixFigure />
              </div>
            </article>
          </Section>

          <Section id="methodology" title="Data & Methodology">
            <div className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-6">
              <ul id="technical-implementation" className="scroll-mt-24 list-disc space-y-2 pl-5 leading-relaxed text-body-foreground marker:text-primary">
                <li><strong className="text-foreground">Corpus & ingestion.</strong> A manifest controls the curated NYC 311 documentation, split into section-aware chunks with stable IDs.</li>
                <li><strong className="text-foreground">Hybrid retrieval.</strong> pgvector dense and PostgreSQL full-text results are fused with RRF (k=60) into the top five; reranking is optional.</li>
                <li><strong className="text-foreground">Grounded generation & controls.</strong> Answers carry a structured status and validated citation IDs. Data questions use four allowlisted read-only tools.</li>
                <li><strong className="text-foreground">Evaluation design.</strong> A 24-question fixture (14 retrieval, 4 analytics, 6 abstention), a non-blind holdout, and manual review of 30 outputs.</li>
              </ul>
              <ArchitectureFlowFigure />
            </div>
          </Section>

          <Section id="recommendations" title="Business Insights & Recommendations">
            <ul id="demonstrates" className="max-w-4xl scroll-mt-24 list-disc space-y-2 pl-5 leading-relaxed text-body-foreground marker:text-primary">
              <li>Use hybrid retrieval as the default. Reranking did not improve recall on this benchmark.</li>
              <li>Prefer abstention to unsupported answers, and improve retrieval for answerable questions. Five of the six offline false abstentions retrieved no chunks.</li>
              <li>Expand the benchmark with a blind holdout before making stronger quality claims.</li>
              <li>Evaluate the hosted configuration before describing hosted answer quality.</li>
            </ul>
          </Section>

          <Section id="limitations" title="Limitations & Responsible Use">
            <ul className="max-w-4xl list-disc space-y-2 pl-5 leading-relaxed text-body-foreground marker:text-primary">
              <li>The benchmark is small and curated, with 14 retrieval and 6 abstention questions. The holdout was non-blind, and no result is statistically significant. The November assessment was a conditional pass: the false-abstention criterion was not met under the offline profile.</li>
              <li>A manual review of 30 offline outputs found four answers that were partial or nonresponsive despite valid citation IDs. Citation validity does not establish answer correctness.</li>
              <li>The hosted demo was not evaluated and differs from the benchmark configuration, using deterministic embeddings. It carries no uptime, latency, or availability guarantee.</li>
              <li>The corpus is curated documentation, not live NYC 311 data. Analytics are four fixed read-only tools over sample CSVs, not text-to-SQL.</li>
              <li>There is no production authentication, authorization, rate limiting, monitoring, or high availability.</li>
            </ul>
          </Section>

          <Section id="evidence" title="Project Resources">
            <div id="hosted-proof" className="flex scroll-mt-24 flex-wrap gap-2">
              <CaseAction href={liveDemoUrl} label="Live Demo" icon={ExternalLink} primary />
              <CaseAction href={repoUrl} label="GitHub Repository" icon={Github} />
              <CaseAction href={evaluationUrl} label="Evaluation Report" icon={BarChart3} />
              <CaseAction href={architectureUrl} label="Architecture" icon={Blocks} />
              <CaseAction href={deploymentUrl} label="Deployment Proof" icon={Server} />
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
