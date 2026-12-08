export type ProjectCategory = "DE" | "AIDE" | "MLAI" | "DA" | "DS"
export type ProjectActionKey =
  | "caseStudy"
  | "decisionBrief"
  | "report"
  | "repo"
  | "data"
  | "architecture"
  | "executionProof"
  | "docs"
  | "screenshots"
  | "mlPipeline"
  | "sqlAnalysis"
  | "live"
  | "comingSoon"

export type FoundationFlowFigureKey = "nyc311-lakehouse" | "cloud-flight-fare"

export interface PortfolioProject {
  category: ProjectCategory
  homepageFeatured?: boolean
  featuredOrder?: number
  featuredLabel?: string
  topLabel?: string
  liveLabel?: string
  status?: string
  title: string
  subtitle: string
  image?: string
  imageAlt?: string
  imageFit?: "cover" | "contain"
  imageAspect?: "4:3"
  caseStudyUrl?: string
  decisionBriefUrl?: string
  reportUrl?: string
  repoUrl?: string
  dataUrl?: string
  architectureUrl?: string
  executionProofUrl?: string
  docsUrl?: string
  screenshotsUrl?: string
  mlPipelineUrl?: string
  sqlAnalysisUrl?: string
  liveUrl?: string
  stack: string[]
  highlights: string[]
  featuredMetrics?: {
    results: { value: string; label: string; context?: string }[]
    context?: string
  }
  flowFigure?: FoundationFlowFigureKey
  proofPoints?: { label: string; detail: string }[]
  homepageHighlightLimit?: number
  showHighlights?: boolean
  cardActions?: ProjectActionKey[]
  primaryCardAction?: ProjectActionKey
}

export const projects: PortfolioProject[] = [
  {
    category: "DE",
    homepageFeatured: false,
    featuredLabel: "AZURE DATA ENGINEERING",
    title: "NYC 311 Service Requests Lakehouse",
    subtitle:
      "Built an Azure lakehouse that lands raw NYC 311 API data with Data Factory and refines it in Databricks into Delta bronze, silver, and gold tables. Demonstrates cloud-run orchestration, dimensional modeling, and reporting-ready marts.",
    image: "/projects/nyc-311-lakehouse.jpg",
    flowFigure: "nyc311-lakehouse",
    caseStudyUrl: "/projects/nyc-311-service-requests-lakehouse",
    repoUrl: "https://github.com/rihua-tech/nyc-311-service-requests-lakehouse",
    architectureUrl: "https://github.com/rihua-tech/nyc-311-service-requests-lakehouse/blob/main/docs/architecture/nyc311-lakehouse-architecture.png",
    executionProofUrl: "/projects/nyc-311-service-requests-lakehouse#execution-proof",
    docsUrl: "https://github.com/rihua-tech/nyc-311-service-requests-lakehouse/tree/main/docs",
    stack: [
      "Azure Data Factory",
      "ADLS Gen2",
      "Databricks",
      "PySpark",
      "Delta Lake",
      "Python",
      "SQL",
    ],
    highlights: [
      "Azure Data Factory -> ADLS Gen2 -> Databricks pipeline with proven raw landing and medallion processing",
      "Reusable data quality checks, dimensional models, and reporting marts",
      "Architecture notes, runbooks, SQL assets, notebook exports, and cloud execution proof",
    ],
    proofPoints: [
      {
        label: "Data-quality checks",
        detail: "Bronze, silver, and gold validation plus reusable null, duplicate, schema, and row-count checks.",
      },
      {
        label: "CI",
        detail: "GitHub Actions runs pytest, Ruff, and JSON validation of the Data Factory assets.",
      },
    ],
    cardActions: ["caseStudy", "repo", "executionProof"],
    primaryCardAction: "caseStudy",
  },
  {
    category: "DE",
    topLabel: "AWS DATA ENGINEERING",
    title: "Cloud Flight Fare Pipeline",
    subtitle:
      "Built a scheduled AWS batch pipeline that runs in a Fargate container to ingest flight fares into S3, load them into Redshift Serverless, and model them with dbt. Demonstrates a proven end-to-end cloud run, tested marts, and secrets kept out of source control.",
    image: "/projects/cloud-flight-fare-pipeline.jpg",
    flowFigure: "cloud-flight-fare",
    caseStudyUrl: "/projects/cloud-flight-fare-pipeline",
    repoUrl: "https://github.com/rihua-tech/cloud-flight-fare-pipeline",
    architectureUrl: "https://github.com/rihua-tech/cloud-flight-fare-pipeline/blob/main/docs/images/current-proven-aws-path.png",
    executionProofUrl: "/projects/cloud-flight-fare-pipeline#execution-proof",
    docsUrl: "https://github.com/rihua-tech/cloud-flight-fare-pipeline/tree/main/docs",
    stack: ["ECS/Fargate", "EventBridge", "S3", "Redshift Serverless", "dbt", "Docker", "Python"],
    highlights: [
      "Proven AWS path: EventBridge Scheduler -> ECS/Fargate -> S3 Bronze -> Redshift Serverless -> dbt marts/tests",
      "CloudWatch success logs, proof screenshots, runbooks, and cost/secret safety notes",
      "Docker batch runner, Redshift COPY load, dbt models/tests, and mart verification",
    ],
    proofPoints: [
      {
        label: "dbt tests",
        detail: "Not-null and uniqueness tests on staging and mart models pass in the Redshift dbt build.",
      },
      {
        label: "Success logs",
        detail: "Manual and scheduled Fargate runs both logged the batch success marker in CloudWatch.",
      },
    ],
    cardActions: ["caseStudy", "repo", "executionProof"],
    primaryCardAction: "caseStudy",
  },
  {
    category: "DE",
    title: "Travelpayouts Flight Collector",
    topLabel: "PYTHON DATA INGESTION",
    subtitle:
      "Python API ingestion project that collects live Travelpayouts flight fare data and publishes dated CSV snapshots for analytics.",
    image: "/projects/travelpayouts-flight-collector.jpg",
    repoUrl: "https://github.com/rihua-tech/travelpayouts-flight-collector",
    dataUrl: "https://github.com/rihua-tech/flight-price-data",
    stack: ["Python", "API Ingestion", "CSV", "Scheduling", "pytest", "GitHub Actions"],
    highlights: [
      "Collects live flight pricing data from the Travelpayouts API",
      "Generates immutable daily CSV snapshots",
      "Includes tests, CI, and automated scheduling",
    ],
  },
  {
    category: "DS",
    homepageFeatured: true,
    featuredOrder: 1,
    topLabel: "Regression & Time Series Forecasting",
    title: "Seattle Building Permit Analytics",
    subtitle:
      "Analyzed 194,564 historical Seattle permit records to model processing times and forecast weekly application volume using feature engineering and chronological validation.",
    image: "/projects/featured-covers/seattle-permit-processing-actual-vs-predicted.svg",
    imageAlt:
      "Historical actual versus XGBoost-predicted median permit processing days on the retrospective 2024 H2 holdout: New (n=473), 190.0 vs 222.3; Change of Use (n=9), 88.0 vs 50.3; Addition/Alteration (n=1,868), 40.0 vs 35.7; Tenant Improvement (n=78), 34.0 vs 30.9; Temporary (n=30), 15.0 vs 45.7. The Change of Use and Temporary samples provide limited evidence.",
    imageFit: "contain",
    repoUrl: "https://github.com/rihua-tech/permit-processing-analytics",
    caseStudyUrl: "/projects/seattle-building-permit-analytics",
    decisionBriefUrl:
      "https://github.com/rihua-tech/permit-processing-analytics/blob/main/reports/decision_brief.pdf",
    stack: [
      "Python",
      "scikit-learn",
      "XGBoost",
      "Regression",
      "Time Series Forecasting",
      "Temporal Validation",
    ],
    highlights: [
      "XGBoost achieved 14.0% lower MAE than the permit-type median on the retrospective 2024 H2 holdout.",
      "Weekly XGBoost forecasting achieved 25.7% lower MAE than Seasonal Naive across the 52-week historical 2025 backtest.",
    ],
    featuredMetrics: {
      results: [
        { value: "14.0%", label: "Lower processing-time MAE", context: "Permit-type median baseline · retrospective 2024 H2 holdout" },
        { value: "25.7%", label: "Lower weekly forecast MAE", context: "Seasonal naive baseline · 52-week historical 2025 backtest" },
      ],
    },
    cardActions: ["caseStudy", "repo", "decisionBrief"],
  },
  {
    category: "MLAI",
    homepageFeatured: true,
    featuredOrder: 4,
    topLabel: "Machine Learning & NLP",
    title: "Financial Complaint Auto-Routing with NLP",
    subtitle:
      "Leakage-safe NLP classification comparing Linear SVM and DistilBERT on eight CFPB complaint categories to inform routing decisions with human review.",
    image: "/projects/featured-covers/financial-complaint-routing-workflow.svg",
    imageAlt:
      "Offline human-in-the-loop evaluation: an NLP model classifies complaints, then a score and margin check sends eligible cases to an auto-route recommendation and uncertain cases to human review.",
    imageFit: "contain",
    repoUrl:
      "https://github.com/rihua-tech/financial-complaint-auto-routing-nlp",
    caseStudyUrl: "/projects/financial-complaint-auto-routing-nlp",
    reportUrl:
      "https://github.com/rihua-tech/financial-complaint-auto-routing-nlp/blob/main/Complaint_Routing_NLP_Report.pdf",
    architectureUrl:
      "https://github.com/rihua-tech/financial-complaint-auto-routing-nlp/blob/main/assets/architecture-overview.png",
    stack: [
      "Python",
      "scikit-learn",
      "PyTorch",
      "DistilBERT",
      "Linear SVM",
    ],
    highlights: [
      "Identified and remediated 39.39% normalized-text leakage in the original test split; corrected group-aware development/final-test splits achieved zero normalized-text overlap.",
      "On the shared 2024 benchmark, the frozen DistilBERT challenger increased Macro F1 from 0.7671 to 0.7949; both frozen models were later compared on a 30,156-row retrospective 2025 cohort.",
    ],
    featuredMetrics: {
      results: [
        { value: "0.767 → 0.795", label: "Macro F1", context: "Linear SVM to DistilBERT · shared 2024 benchmark" },
        { value: "39.4% → 0%", label: "Normalized-text leakage", context: "Original split corrected through group-aware evaluation" },
      ],
    },
    cardActions: ["caseStudy", "repo", "report"],
  },
  {
    category: "AIDE",
    homepageFeatured: true,
    featuredOrder: 2,
    topLabel: "Applied AI & RAG",
    title: "CivicLens RAG Operations Copilot",
    subtitle:
      "Deployed an NYC 311 RAG copilot with hybrid retrieval, validated citations, and bounded analytics workflows that can run through optional LangGraph orchestration.",
    image: "/projects/featured-covers/civiclens-rag-architecture-simplified.svg",
    imageAlt:
      "Simplified grounded RAG workflow: query, hybrid retrieval over NYC 311 sources, LLM, citation validation, and cited answer. Safe abstention applies when evidence is insufficient.",
    imageFit: "contain",
    repoUrl: "https://github.com/rihua-tech/civiclens-rag-nyc311",
    caseStudyUrl: "/projects/civiclens-rag-nyc311",
    liveUrl: "https://civiclens-rag-nyc311.vercel.app",
    liveLabel: "Live Demo",
    architectureUrl:
      "https://github.com/rihua-tech/civiclens-rag-nyc311/blob/main/docs/assets/civiclens-rag-architecture-overview.jpg",
    screenshotsUrl:
      "https://github.com/rihua-tech/civiclens-rag-nyc311/tree/main/docs/screenshots",
    stack: [
      "OpenAI API",
      "LangGraph",
      "FastAPI",
      "pgvector",
      "Next.js",
    ],
    highlights: [
      "Combined semantic search and PostgreSQL full-text retrieval with deterministic Reciprocal Rank Fusion (RRF) over curated NYC 311 knowledge.",
      "November 2026 local Hybrid + OpenAI evaluation: 83.9% Recall@5 (n=14) and 100% abstention recall (6/6).",
    ],
    featuredMetrics: {
      results: [
        { value: "83.9%", label: "Recall@5 (n=14)" },
        { value: "100% (6/6)", label: "Abstention recall" },
      ],
      context: "November 2026 local Hybrid + OpenAI benchmark · 24 questions: 14 retrieval · 4 analytics · 6 abstention",
    },
    cardActions: ["live", "caseStudy", "repo"],
    primaryCardAction: "live",
  },
  {
    category: "DS",
    homepageFeatured: true,
    featuredOrder: 3,
    topLabel: "Experimentation & Causal Inference",
    title: "Hillstrom Marketing A/B/n Testing",
    subtitle:
      "Historical randomized marketing experiment with 64,000 customers, statistical inference, and campaign economics to assess how two promotional emails affected purchase conversion.",
    image: "/projects/featured-covers/hillstrom-primary-conversion-effects.svg",
    imageAlt:
      "Forest plot of purchase conversion lift versus no-email Control with individual 95% Newcombe intervals: Men's email +0.68 percentage points [+0.50, +0.86]; Women's email +0.31 percentage points [+0.15, +0.47]; Holm-adjusted p below 0.001 for both.",
    imageFit: "contain",
    repoUrl: "https://github.com/rihua-tech/hillstrom-ab-testing",
    caseStudyUrl: "/projects/hillstrom-marketing-ab-testing",
    decisionBriefUrl:
      "https://github.com/rihua-tech/hillstrom-ab-testing/blob/main/business-decision-brief.pdf",
    stack: [
      "Python",
      "SQL",
      "A/B Testing",
      "Causal Inference",
      "Holm Correction",
      "Monte Carlo",
    ],
    highlights: [
      "64,000 customers across three randomized arms; Mens and Womens email increased conversion by 0.6805 and 0.3111 percentage points versus Control.",
      "Six simulation scenarios used 2,000 repetitions each; measured treatment effects remain distinct from hypothetical contribution and break-even scenarios.",
    ],
    featuredMetrics: {
      results: [
        { value: "+0.68 pp", label: "Men’s email conversion lift" },
        { value: "+0.31 pp", label: "Women’s email conversion lift" },
      ],
      context: "Percentage-point lift vs. no-email control · Holm-adjusted tests",
    },
    cardActions: ["caseStudy", "repo", "decisionBrief"],
  },
  {
    category: "DS",
    topLabel: "DATA SCIENCE",
    title: "Flight Price Analytics",
    subtitle:
      "Time-based Buy/Wait classification and fare forecasting using route-level price snapshots, feature engineering, and backtesting.",
    image: "/projects/flight-price-analytics.png",
    repoUrl: "https://github.com/rihua-tech/flight-price-analytics",
    mlPipelineUrl:
      "https://github.com/rihua-tech/flight-price-analytics/blob/main/09_flight_buy_wait_ml.py",
    stack: ["Python", "scikit-learn", "Forecasting", "Time-Based Split", "Power BI"],
    highlights: ["Exploratory modeling", "Feature insights", "Prediction angle"],
    cardActions: ["repo", "mlPipeline"],
  },
  {
    category: "DA",
    topLabel: "DATA ANALYTICS",
    title: "Floral Daily SKU Analysis",
    subtitle:
      "Daily SKU sales, margin, promotion, holiday, and waste analysis using Python, SQL, and Power BI to support inventory and business decisions.",
    image: "/projects/floral-sku-analysis.jpg",
    repoUrl: "https://github.com/rihua-tech/floral_daily_sku_analysis",
    sqlAnalysisUrl:
      "https://github.com/rihua-tech/floral_daily_sku_analysis/blob/main/05_Floral_%20Department_%20Analytics.sql",
    stack: ["Python", "SQL", "Power BI", "Inventory Analytics", "Trend Analysis"],
    highlights: ["SKU trends", "Daily insights", "Inventory and sales analytics"],
    cardActions: ["repo", "sqlAnalysis"],
  },
  {
    category: "DA",
    topLabel: "AI REPORTING SAAS",
    title: "Sumryze - AI-Powered SEO Reporting Dashboard",
    subtitle:
      "SaaS-style dashboard for automated SEO reporting, AI-generated summaries, analytics visualizations, and client-ready insights.",
    image: "/projects/sumryze-seo-reporting-dashboard.jpg",
    repoUrl: "https://github.com/rihua-tech/sumryze-saas-website",
    liveUrl: "https://sumryze-saas-website.vercel.app/",
    liveLabel: "Live Site",
    stack: ["Next.js", "TypeScript", "Tailwind", "OpenAI", "REST APIs", "Vercel"],
    highlights: [
      "Automated SEO reporting workflows",
      "Analytics visualizations for performance summaries",
      "AI-generated insights for reporting output",
    ],
  },
]
