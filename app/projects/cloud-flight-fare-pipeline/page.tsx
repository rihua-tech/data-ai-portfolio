import type { Metadata } from "next"
import type { ReactNode } from "react"
import { Github, ShieldCheck } from "lucide-react"
import {
  CaseAction,
  CaseReturnLink,
  CaseFigure,
  CaseProofThumbnail,
  CaseScrollableFigure,
  CaseStudySection,
} from "@/components/case-study"
import { FoundationFlowFigure } from "@/components/foundation-flow-figures"
import { Footer } from "@/components/footer"
import { Navbar } from "@/components/navbar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const caseStudyUrl = "/projects/cloud-flight-fare-pipeline"
const repoUrl = "https://github.com/rihua-tech/cloud-flight-fare-pipeline"
const blobUrl = `${repoUrl}/blob/main`
const treeUrl = `${repoUrl}/tree/main`
const repoRawBase = "https://raw.githubusercontent.com/rihua-tech/cloud-flight-fare-pipeline/main"
const ogImage = "/projects/cloud-flight-fare-pipeline.jpg"

const linkClass =
  "font-medium text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"

const keyQuestions = [
  "How do fares trend by route?",
  "How do fares move month to month?",
  "How does booking lead time affect price?",
  "Do weekend departures price differently?",
]

const pipelineLayers = [
  {
    name: "Bronze · S3",
    detail: "One CSV per snapshot date, plus a run manifest with row counts and output paths. Reruns overwrite a date by default.",
    tables: ["bronze/dt=YYYY-MM-DD/fares.csv"],
  },
  {
    name: "Raw · Redshift",
    detail: "Redshift COPY loads the bronze CSVs into a raw table in Redshift Serverless.",
    tables: ["raw.fares"],
  },
  {
    name: "Staging · dbt",
    detail: "A view that casts types, uppercases airport codes, and drops rows without a price.",
    tables: ["stg_fares"],
  },
  {
    name: "Marts · dbt",
    detail: "A fares fact with booking lead time in days, plus route and date dimensions.",
    tables: ["fact_fares", "dim_route", "dim_date"],
  },
]

const stages: Array<{
  value: string
  label: string
  title: string
  summary: ReactNode
  folder: string
  runbook: string
  shots: Array<{ title: string; path: string; caption: string }>
}> = [
  {
    value: "s3-ingestion",
    label: "S3 ingestion",
    title: "Fare snapshots land in S3",
    summary:
      "The ingestion module called the fare API and wrote one CSV per snapshot date under the S3 bronze prefix, plus a manifest recording row counts, output paths, and whether each date was written or overwritten.",
    folder: "docs/screenshots/week7",
    runbook: "docs/runbooks/week7_s3_bronze_ingestion.md",
    shots: [
      { title: "Ingestion runs", path: "docs/screenshots/week7/01-terminal-run-output-row-counts.png", caption: "Dated partitions uploaded and manifests written." },
      { title: "Bronze prefix", path: "docs/screenshots/week7/02-s3-bronze-prefix-view.png", caption: "Date folders and the manifest folder in S3." },
      { title: "Date partition", path: "docs/screenshots/week7/03-s3-date-partition-opened.png", caption: "One fares.csv per snapshot date." },
      { title: "Run manifest", path: "docs/screenshots/week7/05-manifest-output-proof.png", caption: "Dates, output paths, and row counts per partition." },
    ],
  },
  {
    value: "redshift-dbt",
    label: "Redshift + dbt",
    title: "Redshift load and dbt build",
    summary:
      "Redshift COPY loaded the bronze CSVs into raw.fares on Redshift Serverless. dbt then built the staging view and three mart tables and ran all 12 tests against the Redshift target.",
    folder: "docs/screenshots/week8",
    runbook: "docs/runbooks/week8_redshift_warehouse_proof.md",
    shots: [
      { title: "Schema setup and COPY", path: "docs/screenshots/week8/04-redshift-load-command-success.png", caption: "Reset, create-table, and COPY scripts succeeded." },
      { title: "Raw-load checks", path: "docs/screenshots/week8/05-redshift-raw-load-proof-queries.png", caption: "42 rows across 14 dates, no key-column nulls." },
      { title: "dbt build", path: "docs/screenshots/week8/07-dbt-build-redshift-success.png", caption: "Four models built and 12 tests passed." },
      { title: "Mart row counts", path: "docs/screenshots/week8/08-redshift-mart-query-proof.png", caption: "Row counts for raw, staging, and each mart." },
    ],
  },
  {
    value: "fargate-scheduler",
    label: "Fargate + scheduler",
    title: "Scheduled batch on ECS Fargate",
    summary: (
      <>
        The full batch (ingest, load, dbt build, verify) ran as one Docker task on ECS Fargate, first started by
        hand and then by EventBridge Scheduler. The scheduled run&apos;s CloudWatch log ends with{" "}
        <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-[0.9375rem] text-secondary-foreground">
          WEEK9_BATCH_SUCCESS
        </code>
        , the marker the batch runner prints only after every step succeeds.
      </>
    ),
    folder: "docs/screenshots/week9",
    runbook: "docs/runbooks/week9_ecs_fargate_scheduler_proof.md",
    shots: [
      { title: "Image in ECR", path: "docs/screenshots/week9/01-ecr-pushed-image-tag.png", caption: "Batch image pushed to a private repository." },
      { title: "Manual Fargate run", path: "docs/screenshots/week9/04-manual-fargate-task-exit-code-0.png", caption: "Task stopped with exit code 0." },
      { title: "Scheduler target", path: "docs/screenshots/week9/06-eventbridge-scheduler-enabled-target.png", caption: "One-time schedule that runs the Fargate task." },
      { title: "Scheduled run log", path: "docs/screenshots/week9/07-cloudwatch-scheduled-run-week9-success.png", caption: "Mart row counts, then the success marker." },
    ],
  },
]

const repoLinks = [
  { label: "Docs", href: `${treeUrl}/docs` },
  { label: "Ingestion", href: `${treeUrl}/ingestion` },
  { label: "Batch runner", href: `${blobUrl}/scripts/run_aws_batch_pipeline.py` },
  { label: "Redshift SQL", href: `${treeUrl}/sql/redshift` },
  { label: "dbt project", href: `${treeUrl}/dbt/flight_fares` },
  { label: "AWS templates", href: `${treeUrl}/aws` },
  { label: "Mart usage guide", href: `${blobUrl}/docs/how_to_use_marts.md` },
]

export const metadata: Metadata = {
  title: "Cloud Flight Fare Pipeline | Rihua Van Steenburgh",
  description:
    "Data engineering case study: a scheduled AWS batch pipeline using EventBridge Scheduler, ECS Fargate, S3, Redshift Serverless, dbt, and CloudWatch, with recorded cloud runs.",
  alternates: {
    canonical: caseStudyUrl,
  },
  openGraph: {
    title: "Cloud Flight Fare Pipeline",
    description:
      "Scheduled AWS batch pipeline on ECS Fargate: fare snapshots land in S3, load into Redshift Serverless, and build tested dbt marts.",
    url: caseStudyUrl,
    images: [{ url: ogImage, alt: "Cloud Flight Fare Pipeline project image" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cloud Flight Fare Pipeline",
    description: "Scheduled AWS batch pipeline with EventBridge, ECS Fargate, S3, Redshift Serverless, dbt, and CloudWatch.",
    images: [ogImage],
  },
}

function rawUrl(path: string) {
  return `${repoRawBase}/${path.split("/").map(encodeURIComponent).join("/")}`
}

export default function CloudFlightFarePipelinePage() {
  return (
    <>
      <Navbar />
      <main className="reading-text relative">
        <section id="summary" className="relative scroll-mt-24 bg-muted px-5 py-10 sm:px-6 md:py-12 lg:py-16">
          <div className="relative mx-auto max-w-6xl">
            <CaseReturnLink section="foundations" />
            <p className="text-sm font-semibold tracking-[0.1em] text-primary uppercase">Data Engineering Case Study</p>
            <h1 className="mt-3 text-[clamp(2rem,4vw,3.25rem)]/[1.15] font-bold tracking-tight text-balance text-foreground">
              Cloud Flight Fare Pipeline
            </h1>
            <p className="lead-text mt-5">
              Can a scheduled batch job turn flight fare API snapshots into tested, analytics-ready tables on AWS? I
              built a containerized pipeline that EventBridge Scheduler runs on ECS Fargate. It lands fares in S3, loads
              Redshift Serverless, and builds dbt marts, logging each run to CloudWatch.
            </p>
            <p className="support-text mt-5 text-muted-foreground">
              Manual and scheduled Fargate runs on AWS · daily schedule disabled to avoid cost
            </p>
            <p className="mt-2 support-text text-primary">
              EventBridge Scheduler · ECS Fargate · S3 · Redshift Serverless · Secrets Manager · dbt · Docker · Python ·
              CloudWatch · GitHub Actions
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <CaseAction href={repoUrl} label="GitHub Repository" icon={Github} primary />
              <CaseAction href="#execution-proof" label="Execution Proof" icon={ShieldCheck} />
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-[75rem] px-5 sm:px-6">
          <CaseStudySection id="overview" title="Overview">
            <p className="max-w-[72ch] text-body-foreground">
              Fares shift with route, booking lead time, and season, which makes &ldquo;when should I book?&rdquo; hard
              to answer. The pipeline turns daily fare snapshots from the Travelpayouts API into tested marts that
              answer four questions:
            </p>
            <ul className="grid max-w-[72ch] list-disc gap-x-8 gap-y-1 pl-5 text-body-foreground marker:text-primary sm:grid-cols-2">
              {keyQuestions.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ul>
          </CaseStudySection>

          <CaseStudySection id="architecture" title="Architecture">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-8">
              <ul className="list-disc space-y-3 pl-5 text-body-foreground marker:text-primary">
                <li>
                  <strong className="text-foreground">Trigger.</strong> EventBridge Scheduler starts an ECS Fargate task
                  from the pipeline&apos;s Docker image in ECR.
                </li>
                <li>
                  <strong className="text-foreground">Batch runner.</strong> One Python entrypoint runs S3 ingestion,
                  Redshift load, dbt build, and mart verification in order, and stops at the first failure.
                </li>
                <li>
                  <strong className="text-foreground">Configuration.</strong> The dbt profile is generated at runtime
                  from environment variables; the Redshift password comes from Secrets Manager.
                </li>
                <li>
                  <strong className="text-foreground">Logging.</strong> Each run&apos;s step-by-step output goes to
                  CloudWatch Logs.
                </li>
              </ul>
              <CaseFigure
                caption={
                  <>
                    Details:{" "}
                    <a href={`${blobUrl}/docs/architecture.md`} className={linkClass}>
                      architecture notes
                    </a>
                    .
                  </>
                }
              >
                <CaseScrollableFigure label="Cloud Flight Fare Pipeline architecture figure">
                  <FoundationFlowFigure figure="cloud-flight-fare" />
                </CaseScrollableFigure>
              </CaseFigure>
            </div>
          </CaseStudySection>

          <CaseStudySection id="pipeline-data-model" title="Pipeline & Data Model">
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {pipelineLayers.map(({ name, detail, tables }) => (
                <li key={name} className="min-w-0 rounded-xl border border-border bg-card p-4">
                  <p className="font-semibold text-foreground">{name}</p>
                  <p className="mt-1 support-text text-body-foreground">{detail}</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={`${name} tables`}>
                    {tables.map((table) => (
                      <li
                        key={table}
                        className="max-w-full break-all rounded-md bg-secondary px-2.5 py-1 font-mono text-sm text-secondary-foreground"
                      >
                        {table}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
            <ul className="max-w-[72ch] list-disc space-y-3 pl-5 text-body-foreground marker:text-primary">
              <li>
                <strong className="text-foreground">Analysis queries.</strong> SQL on the marts covers{" "}
                <a href={`${blobUrl}/sql/analysis/route_price_trends.sql`} className={linkClass}>
                  route fare trends
                </a>
                ,{" "}
                <a href={`${blobUrl}/README.md#example-queries--outputs`} className={linkClass}>
                  monthly fare movement
                </a>
                ,{" "}
                <a href={`${blobUrl}/sql/analysis/lead_time_buckets.sql`} className={linkClass}>
                  lead-time buckets
                </a>
                , and{" "}
                <a href={`${blobUrl}/sql/analysis/weekday_vs_weekend.sql`} className={linkClass}>
                  weekday vs. weekend fares
                </a>
                .
              </li>
            </ul>
          </CaseStudySection>

          <CaseStudySection id="data-quality" title="Data Quality & Testing">
            <ul className="max-w-[72ch] list-disc space-y-3 pl-5 text-body-foreground marker:text-primary">
              <li>
                <strong className="text-foreground">CI.</strong>{" "}
                <a href={`${blobUrl}/.github/workflows/ci.yml`} className={linkClass}>
                  GitHub Actions
                </a>{" "}
                runs Ruff, pytest, a sample-data load into a Postgres service container, and dbt build on pull requests
                and pushes to main. pytest covers ingestion, the Redshift SQL helpers, the batch runner&apos;s commands,
                and the AWS templates.
              </li>
              <li>
                <strong className="text-foreground">dbt tests.</strong> Twelve tests: not-null checks on date, origin,
                destination, and price in staging and the fact table, plus unique, not-null keys on the route and date
                dimensions.
              </li>
              <li>
                <strong className="text-foreground">Load and mart checks.</strong> After the first COPY,{" "}
                <a href={`${blobUrl}/sql/redshift/03_raw_load_proof_queries.sql`} className={linkClass}>
                  proof queries
                </a>{" "}
                checked row count, date range, and key-column nulls.{" "}
                <a href={`${blobUrl}/sql/redshift/verify_marts.sql`} className={linkClass}>
                  verify_marts.sql
                </a>{" "}
                reports row counts for raw, staging, and each mart, and runs as the last step of every batch.
              </li>
              <li>
                <strong className="text-foreground">Run locally.</strong> Docker Compose starts Postgres; then load the
                sample data, run dbt build, and run the analysis queries, with no AWS credentials needed. See the{" "}
                <a href={`${repoUrl}#quickstart-local-demo-in-10-minutes`} className={linkClass}>
                  quickstart
                </a>
                .
              </li>
            </ul>
          </CaseStudySection>

          <CaseStudySection id="execution-proof" title="Execution Proof">
            <Tabs defaultValue="fargate-scheduler" className="gap-4">
              <TabsList
                aria-label="Execution proof stages"
                className="h-auto w-full flex-wrap justify-start gap-1 rounded-xl border border-border bg-card p-1 sm:w-fit"
              >
                {stages.map(({ value, label }) => (
                  <TabsTrigger
                    key={value}
                    value={value}
                    className="min-h-11 max-w-full flex-none rounded-lg px-3 py-2 text-base whitespace-normal text-muted-foreground data-[state=active]:border-primary data-[state=active]:bg-primary/10 data-[state=active]:text-foreground"
                  >
                    {label}
                  </TabsTrigger>
                ))}
              </TabsList>

              {stages.map(({ value, label, title, summary, folder, runbook, shots }) => (
                <TabsContent
                  key={value}
                  value={value}
                  className="space-y-5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  <h3 className="entry-title text-foreground">{title}</h3>
                  <p className="max-w-[72ch] text-body-foreground">{summary}</p>
                  <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                    {shots.map((shot) => (
                      <CaseProofThumbnail
                        key={shot.path}
                        title={shot.title}
                        src={rawUrl(shot.path)}
                        caption={shot.caption}
                      />
                    ))}
                  </ul>
                  <p className="support-text flex flex-wrap gap-x-5 gap-y-2">
                    <a href={`${blobUrl}/${runbook}`} className={linkClass}>
                      {label} runbook
                    </a>
                    <a href={`${treeUrl}/${folder}`} className={linkClass}>
                      All {label} screenshots
                    </a>
                  </p>
                </TabsContent>
              ))}
            </Tabs>
          </CaseStudySection>

          <CaseStudySection id="scope" title="Scope & Next Steps">
            <div className="grid gap-4 md:grid-cols-2 md:gap-6">
              <div className="space-y-4">
                <h3 className="font-semibold text-foreground">Current scope</h3>
                <ul className="list-disc space-y-3 pl-5 text-body-foreground marker:text-primary">
                  <li>
                    Cloud runs: one manual and one scheduled Fargate run. The recurring daily schedule was disabled
                    afterward to avoid ongoing cost.
                  </li>
                  <li>
                    Orchestration: the{" "}
                    <a href={`${repoUrl}#local-airflow-demo`} className={linkClass}>
                      Airflow DAG
                    </a>{" "}
                    runs locally only; EventBridge Scheduler is the cloud trigger.
                  </li>
                  <li>Infrastructure: AWS CLI JSON templates.</li>
                  <li>
                    BI: a static{" "}
                    <a href={`${blobUrl}/docs/images/dashboard_screenshot.png`} className={linkClass}>
                      dashboard preview
                    </a>
                    .
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="font-semibold text-foreground">Next steps</h3>
                <ul className="list-disc space-y-3 pl-5 text-body-foreground marker:text-primary">
                  <li>Infrastructure as code with Terraform or CloudFormation.</li>
                  <li>Monitoring and alerting.</li>
                  <li>A fuller BI dashboard on the marts.</li>
                  <li>A buy-vs-wait ML extension.</li>
                </ul>
              </div>
            </div>
            <nav aria-label="Repository contents" className="pt-2">
              <ul className="support-text flex flex-wrap gap-x-5 gap-y-2">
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
