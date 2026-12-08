import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ExternalLink, Github, ShieldCheck } from "lucide-react"
import { CaseAction, CaseFigure, CaseScrollableFigure, CaseStudySection } from "@/components/case-study"
import { FoundationFlowFigure } from "@/components/foundation-flow-figures"
import { Footer } from "@/components/footer"
import { Navbar } from "@/components/navbar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const caseStudyUrl = "/projects/nyc-311-service-requests-lakehouse"
const repoUrl = "https://github.com/rihua-tech/nyc-311-service-requests-lakehouse"
const blobUrl = `${repoUrl}/blob/main`
const treeUrl = `${repoUrl}/tree/main`
const repoRawBase = "https://raw.githubusercontent.com/rihua-tech/nyc-311-service-requests-lakehouse/main"
const ogImage = "/projects/nyc-311-lakehouse.jpg"

const linkClass =
  "font-medium text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"

const keyQuestions = [
  "How many requests arrive each day?",
  "Which agencies and complaint types drive demand?",
  "How long does resolution take?",
  "Where is backlog building up?",
]

const medallionLayers = [
  {
    name: "Bronze",
    detail: "Landed raw JSON with ingest metadata and record hashes; duplicates are removed before the table is republished.",
    tables: ["nyc311_service_requests_raw"],
  },
  {
    name: "Silver",
    detail: "Cleaned service requests plus agency, complaint-type, location, and status reference tables, with quality rules applied.",
    tables: ["service_requests_clean"],
  },
  {
    name: "Gold",
    detail: "Five dimensions, a request-level fact table, and three narrow metric marts.",
    tables: ["fact_service_requests", "mart_request_volume_daily", "mart_service_performance", "mart_backlog_snapshot"],
  },
]

const milestones = [
  {
    value: "milestone-9",
    label: "Notebook run (M9)",
    short: "M9",
    title: "Databricks + ADLS notebooks",
    summary:
      "The first Azure Databricks run against ADLS: setup, bronze, silver, gold, and validation notebooks executed with secret lookups and ADLS-backed Delta outputs.",
    folder: "docs/screenshots/milestone-9",
    shots: [
      { title: "Secrets and widgets", path: "docs/screenshots/milestone-9/m9_databricks/setup proof/m9-secrets-and-widgets-success.png", caption: "Notebook setup completed." },
      { title: "Bronze ingest", path: "docs/screenshots/milestone-9/m9_databricks/bronze proof/m9-bronze-ingest-success.png", caption: "Raw payloads written to bronze Delta." },
      { title: "Gold tables", path: "docs/screenshots/milestone-9/m9-gold-dimensions-facts-marts.png", caption: "Dimensions, fact, and marts built." },
      { title: "Gold validation", path: "docs/screenshots/milestone-9/m9_databricks/validation proof/m9-validation-gold-pass.png", caption: "Gold validation notebook passed." },
    ],
  },
  {
    value: "milestone-10",
    label: "Jobs workflow (M10)",
    short: "M10",
    title: "Databricks Jobs workflow",
    summary:
      "A Databricks Jobs & Pipelines workflow ran the same notebook chain end to end, with task dependencies and run parameters.",
    folder: "docs/screenshots/milestone-10",
    shots: [
      { title: "Task dependencies", path: "docs/screenshots/milestone-10/m10-task-dependency-view.png", caption: "Setup-to-validation task ordering." },
      { title: "Successful job run", path: "docs/screenshots/milestone-10/m10-successful-job-run.png", caption: "Workflow completed end to end." },
      { title: "Job parameters", path: "docs/screenshots/milestone-10/m10-job-parameters.png", caption: "Runtime parameters passed to tasks." },
      { title: "Gold and validation tasks", path: "docs/screenshots/milestone-10/m10-workflow-dag-part2-gold-validation.png", caption: "Gold and validation steps in the same job." },
    ],
  },
  {
    value: "milestone-11",
    label: "ADF handoff (M11)",
    short: "M11",
    title: "ADF raw landing + Databricks handoff",
    summary:
      "Data Factory called the NYC 311 REST API, landed raw JSON in ADLS, and handed off to Databricks for bronze, silver, and gold processing. Closeout was validated with manual or path-based checks on the ADLS-backed Delta outputs.",
    folder: "docs/screenshots/milestone-11",
    shots: [
      { title: "ADF pipeline run", path: "docs/screenshots/milestone-11/m11_adf_run_success.png", caption: "REST extraction succeeded in Data Factory." },
      { title: "Raw JSON in ADLS", path: "docs/screenshots/milestone-11/m11_adls_raw_landing.png", caption: "Raw payload landed in the ADLS raw path." },
      { title: "Databricks handoff", path: "docs/screenshots/milestone-11/m11_adf_to_databricks_handoff.png", caption: "Run parameters passed to the bronze notebook." },
      { title: "Validation passed", path: "docs/screenshots/milestone-11/m11_validation_passed.png", caption: "ADLS-backed Delta outputs checked." },
    ],
  },
] as const

const repoLinks = [
  { label: "Docs", href: `${treeUrl}/docs` },
  { label: "Python modules", href: `${treeUrl}/src` },
  { label: "Databricks notebooks", href: `${treeUrl}/databricks/notebooks` },
  { label: "SQL", href: `${treeUrl}/sql` },
  { label: "ADF pipeline JSON", href: `${blobUrl}/infra/adf/pipeline_nyc311_ingest.json` },
  { label: "Databricks workflow JSON", href: `${blobUrl}/infra/databricks/workflow-job.json` },
]

export const metadata: Metadata = {
  title: "NYC 311 Service Requests Lakehouse | Rihua Van Steenburgh",
  description:
    "Data engineering case study: an Azure medallion lakehouse using Data Factory, ADLS Gen2, Databricks, PySpark, and Delta Lake, with milestone-based cloud execution proof.",
  alternates: {
    canonical: caseStudyUrl,
  },
  openGraph: {
    title: "NYC 311 Service Requests Lakehouse",
    description:
      "Azure medallion lakehouse with Data Factory raw landing, Databricks bronze/silver/gold processing, and cloud execution proof.",
    url: caseStudyUrl,
    images: [{ url: ogImage, alt: "NYC 311 Service Requests Lakehouse illustration" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NYC 311 Service Requests Lakehouse",
    description: "Azure medallion lakehouse with Data Factory, Databricks, Delta Lake, and cloud execution proof.",
    images: [ogImage],
  },
}

function rawUrl(path: string) {
  return `${repoRawBase}/${path.split("/").map(encodeURIComponent).join("/")}`
}

function ProofThumbnail({ title, path, caption }: { title: string; path: string; caption: string }) {
  const src = rawUrl(path)

  return (
    <li className="min-w-0">
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        className="group block h-full overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <span className="relative block aspect-[16/10] overflow-hidden bg-secondary">
          <Image
            src={src}
            alt={`${title} screenshot`}
            fill
            unoptimized
            sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 25vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </span>
        <span className="block p-3">
          <span className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
            {title}
            <ExternalLink className="size-3.5 text-primary" aria-hidden="true" />
            <span className="sr-only">(opens full-size screenshot)</span>
          </span>
          <span className="mt-1 block text-sm leading-snug text-body-foreground">{caption}</span>
        </span>
      </a>
    </li>
  )
}

export default function NYC311CaseStudyPage() {
  return (
    <>
      <Navbar />
      <main className="relative">
        <section id="summary" className="relative scroll-mt-24 px-4 pt-9 pb-6 sm:px-6 sm:pt-12 sm:pb-8">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(45,212,191,0.13),transparent_45%)]" />
          <div className="relative mx-auto max-w-6xl">
            <Link
              href="/#projects"
              className="mb-5 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to projects
            </Link>
            <p className="font-mono text-xs tracking-[0.2em] text-primary uppercase">Data Engineering Case Study</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              NYC 311 Service Requests Lakehouse
            </h1>
            <p className="mt-3 max-w-3xl text-lg leading-relaxed text-body-foreground">
              Can raw NYC 311 API data become reliable, analytics-ready tables on Azure? I built a medallion lakehouse
              that lands data with Data Factory and processes it in Databricks into Delta bronze, silver, and gold
              tables, verified through recorded cloud runs.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Cloud-proven ADF → Databricks path · Power BI report planned
            </p>
            <p className="mt-2 text-xs leading-relaxed text-primary/80">
              Azure Data Factory · ADLS Gen2 · Azure Databricks · PySpark · Delta Lake · SQL · pytest · GitHub Actions
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <CaseAction href={repoUrl} label="GitHub Repository" icon={Github} primary />
              <CaseAction href="#execution-proof" label="Execution Proof" icon={ShieldCheck} />
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-[75rem] px-4 sm:px-6">
          <CaseStudySection id="overview" title="Overview">
            <p className="max-w-3xl leading-relaxed text-body-foreground">
              NYC 311 service requests show how city issues are reported, routed, and resolved across agencies and
              locations. The lakehouse turns raw API extracts into reusable Delta tables and marts that answer four
              operational questions:
            </p>
            <ul className="grid max-w-3xl list-disc gap-x-8 gap-y-1 pl-5 leading-relaxed text-body-foreground marker:text-primary sm:grid-cols-2">
              {keyQuestions.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ul>
          </CaseStudySection>

          <CaseStudySection id="architecture" title="Architecture">
            <div className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-6">
              <ul className="list-disc space-y-2 pl-5 leading-relaxed text-body-foreground marker:text-primary">
                <li>
                  <strong className="text-foreground">Landing.</strong> Data Factory calls the NYC 311 REST API for a
                  bounded time window and lands raw JSON in ADLS Gen2.
                </li>
                <li>
                  <strong className="text-foreground">Handoff.</strong> A Databricks notebook activity receives the run
                  date, batch ID, extraction window, and landing path.
                </li>
                <li>
                  <strong className="text-foreground">Processing.</strong> Databricks builds the bronze, silver, and gold
                  Delta tables, stored in ADLS.
                </li>
                <li>
                  <strong className="text-foreground">Ownership.</strong> Data Factory owns the extraction window, so
                  bronze does not advance the source watermark in this mode.
                </li>
              </ul>
              <CaseFigure
                caption={
                  <>
                    Details:{" "}
                    <a href={`${blobUrl}/docs/architecture/architecture-diagram.md`} className={linkClass}>
                      architecture diagram
                    </a>{" "}
                    and{" "}
                    <a href={`${blobUrl}/docs/architecture/data-flow.md`} className={linkClass}>
                      data flow
                    </a>
                    .
                  </>
                }
              >
                <CaseScrollableFigure label="NYC 311 lakehouse architecture figure">
                  <FoundationFlowFigure figure="nyc311-lakehouse" />
                </CaseScrollableFigure>
              </CaseFigure>
            </div>
          </CaseStudySection>

          <CaseStudySection id="pipeline-data-model" title="Pipeline & Data Model">
            <ul className="grid gap-3 md:grid-cols-3">
              {medallionLayers.map(({ name, detail, tables }) => (
                <li key={name} className="min-w-0 rounded-xl border border-border bg-card p-4">
                  <p className="font-semibold text-foreground">{name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-body-foreground">{detail}</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={`${name} tables`}>
                    {tables.map((table) => (
                      <li
                        key={table}
                        className="max-w-full break-all rounded-md bg-secondary px-2 py-0.5 font-mono text-xs text-secondary-foreground"
                      >
                        {table}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
            <ul className="max-w-4xl list-disc space-y-2 pl-5 leading-relaxed text-body-foreground marker:text-primary">
              <li>
                <strong className="text-foreground">Marts.</strong> Daily request volume; closed requests and average
                resolution hours by agency and complaint type; and open requests by status and agency per snapshot date.
              </li>
              <li>
                <strong className="text-foreground">Orchestration.</strong> A Databricks Jobs workflow runs the setup,
                bronze, silver, gold, and validation notebooks as dependent tasks.
              </li>
            </ul>
          </CaseStudySection>

          <CaseStudySection id="data-quality" title="Data Quality & Testing">
            <ul className="max-w-4xl list-disc space-y-2 pl-5 leading-relaxed text-body-foreground marker:text-primary">
              <li>
                <strong className="text-foreground">Reusable checks.</strong> Python helpers for null, duplicate,
                schema, and row-count checks.
              </li>
              <li>
                <strong className="text-foreground">Validation notebooks.</strong> Bronze, silver, and gold checks
                cover metadata completeness, duplicates, key uniqueness, and fact-to-silver reconciliation.
              </li>
              <li>
                <strong className="text-foreground">SQL checks.</strong> Null-check and reconciliation queries across
                layers.
              </li>
              <li>
                <strong className="text-foreground">Tests and CI.</strong> pytest unit and integration tests run the
                Python logic locally, without a live Spark cluster. GitHub Actions runs pytest, Ruff, and JSON
                validation of the Data Factory definitions on pull requests and pushes to main.
              </li>
            </ul>
          </CaseStudySection>

          <CaseStudySection id="execution-proof" title="Execution Proof">
            <Tabs defaultValue="milestone-11" className="gap-4">
              <TabsList
                aria-label="Execution proof milestones"
                className="h-auto w-full flex-wrap justify-start gap-1 rounded-xl border border-border bg-card/60 p-1 sm:w-fit"
              >
                {milestones.map(({ value, label }) => (
                  <TabsTrigger
                    key={value}
                    value={value}
                    className="flex-none rounded-lg px-3 py-2 text-sm text-muted-foreground data-[state=active]:border-primary/25 data-[state=active]:bg-primary/10 data-[state=active]:text-foreground"
                  >
                    {label}
                  </TabsTrigger>
                ))}
              </TabsList>

              {milestones.map(({ value, short, title, summary, folder, shots }) => (
                <TabsContent
                  key={value}
                  value={value}
                  className="space-y-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  <h3 className="text-xl font-semibold text-foreground">{title}</h3>
                  <p className="max-w-3xl leading-relaxed text-body-foreground">{summary}</p>
                  <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                    {shots.map((shot) => (
                      <ProofThumbnail key={shot.path} {...shot} />
                    ))}
                  </ul>
                  <p className="text-sm">
                    <a href={`${treeUrl}/${folder}`} className={linkClass}>
                      All {short} screenshots
                    </a>
                  </p>
                </TabsContent>
              ))}
            </Tabs>
            <p className="text-sm leading-relaxed text-body-foreground">
              Steps to run and verify each stage are in the{" "}
              <a href={`${blobUrl}/docs/runbooks/pipeline-runbook.md`} className={linkClass}>
                pipeline runbook
              </a>
              .
            </p>
          </CaseStudySection>

          <CaseStudySection id="scope" title="Scope & Next Steps">
            <div className="grid gap-4 md:grid-cols-2 md:gap-6">
              <div className="space-y-2">
                <h3 className="font-semibold text-foreground">Current scope</h3>
                <ul className="list-disc space-y-2 pl-5 leading-relaxed text-body-foreground marker:text-primary">
                  <li>Cloud path: Data Factory raw landing, Databricks handoff, and ADLS-backed Delta processing.</li>
                  <li>
                    Power BI: <a href={`${blobUrl}/powerbi/metrics-definition.md`} className={linkClass}>metric definitions</a>{" "}
                    and <a href={`${blobUrl}/powerbi/nyc311_dashboard_mockup.md`} className={linkClass}>dashboard mockup</a>;
                    full report planned.
                  </li>
                  <li>Infrastructure: Data Factory and Databricks JSON document the deployed shape as starter assets.</li>
                  <li>Backlog: the snapshot mart approximates open requests; status history is not modeled.</li>
                </ul>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-foreground">Next steps</h3>
                <ul className="list-disc space-y-2 pl-5 leading-relaxed text-body-foreground marker:text-primary">
                  <li>Deployment automation, monitoring, and alerting.</li>
                  <li>Full infrastructure as code for Data Factory and Databricks.</li>
                  <li>Automated backfill and replay.</li>
                  <li>A finished Power BI report on the gold marts.</li>
                </ul>
              </div>
            </div>
            <nav aria-label="Repository contents" className="pt-2">
              <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                {repoLinks.map(({ label, href }) => (
                  <li key={href}>
                    <a href={href} className={linkClass}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </CaseStudySection>
        </div>
      </main>
      <Footer />
    </>
  )
}
