# Data Science & Applied AI Portfolio

[![CI](https://github.com/rihua-tech/data-ai-portfolio/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/rihua-tech/data-ai-portfolio/actions/workflows/ci.yml?query=branch%3Amain)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?logo=vercel)](https://rihua.dev/)

Portfolio for data science, statistical experimentation, machine learning, predictive modeling and forecasting, NLP and applied AI, and RAG/LLM applications. Supporting data and cloud engineering projects show the pipelines behind the analysis. Each project pairs measured results with its validation approach and stated limitations.

**Live portfolio:** [rihua.dev](https://rihua.dev/)

## Featured Data Science & Applied AI Projects

### Seattle Building Permit Analytics

Predicts permit processing times and forecasts weekly application volume to support applicant guidance and intake planning.

- Analyzed a snapshot of 194,564 historical permit records using chronological validation and label-maturity safeguards.
- XGBoost reduced processing-time MAE by **14.0%** (56.6 vs. 65.8 days) against a permit-type median baseline on a retrospective 2024 H2 holdout.
- Weekly forecasting reduced MAE by **25.7%** (13.2 vs. 17.7 applications/week, rounded) against a seasonal naive baseline across a 52-week historical backtest; the model underpredicted both peak weeks.

**Methods & tools:** Python, pandas, scikit-learn, XGBoost, regression, time series forecasting, temporal validation, pytest

**Evidence:** [Case Study](https://rihua.dev/projects/seattle-building-permit-analytics) · [Repository](https://github.com/rihua-tech/permit-processing-analytics) · [Decision Brief](https://github.com/rihua-tech/permit-processing-analytics/blob/main/reports/decision_brief.pdf) · [Regression Holdout Report](https://github.com/rihua-tech/permit-processing-analytics/blob/main/reports/study2/final_report.md) · [Forecasting Report](https://github.com/rihua-tech/permit-processing-analytics/blob/main/reports/phase4/final_report.md)

### Hillstrom Marketing A/B/n Testing & Causal Impact Analysis

Measures whether two promotional emails increased purchase conversion in a historical randomized experiment with 64,000 customers, and when they would cover their cost.

- Men's and Women's emails raised conversion by **+0.68 pp** and **+0.31 pp** versus no-email control (6.81 and 3.11 additional buyers per 1,000 assigned); both passed Holm-adjusted significance testing (adjusted p < 0.001).
- Passed sample-ratio and balance checks, then validated the tests with Monte Carlo simulation (six scenarios, 2,000 repetitions each).
- Modeled break-even email costs and contribution under explicit assumptions; financial results are modeled, not observed profit, and the 2008 data may not generalize to current audiences.

**Methods & tools:** Python, SQL, pandas, SciPy, statsmodels, A/B/n testing, causal inference, Holm correction, Monte Carlo simulation, pytest

**Evidence:** [Case Study](https://rihua.dev/projects/hillstrom-marketing-ab-testing) · [Repository](https://github.com/rihua-tech/hillstrom-ab-testing) · [Decision Brief](https://github.com/rihua-tech/hillstrom-ab-testing/blob/main/business-decision-brief.pdf) · [Primary Inference Report](https://github.com/rihua-tech/hillstrom-ab-testing/blob/main/reports/primary-inference.md) · [Simulation Validation](https://github.com/rihua-tech/hillstrom-ab-testing/blob/main/reports/simulation-validation.md)

### Financial Complaint Auto-Routing with NLP

Classifies CFPB complaint narratives into eight product categories and recommends automatic routing only for confident cases, sending the rest to human review. Offline research prototype, not a production deployment.

- Detected **39.39%** normalized-text overlap (3,876 of 9,840 rows) in the original test split and rebuilt group-aware splits with zero overlap.
- On the shared 2024 benchmark, DistilBERT improved Macro F1 from **0.7671 to 0.7949** and routed more cases, while TF-IDF + Linear SVM kept slightly better routed accuracy and misroute rate.
- A 30,156-row retrospective 2025 cohort reproduced the trade-off; the Linear SVM remains the temporally validated benchmark and DistilBERT a frozen challenger.

**Methods & tools:** Python, scikit-learn, TF-IDF, Linear SVM, PyTorch, Transformers, DistilBERT, selective routing, temporal validation

**Evidence:** [Case Study](https://rihua.dev/projects/financial-complaint-auto-routing-nlp) · [Repository](https://github.com/rihua-tech/financial-complaint-auto-routing-nlp) · [Full Project Report](https://github.com/rihua-tech/financial-complaint-auto-routing-nlp/blob/main/Complaint_Routing_NLP_Report.pdf) · [Shared 2024 Evaluation](https://github.com/rihua-tech/financial-complaint-auto-routing-nlp/blob/main/reports/v1_v2_2024_comparison.md) · [2025 Retrospective Evaluation](https://github.com/rihua-tech/financial-complaint-auto-routing-nlp/blob/main/reports/v2_2025_retrospective_results.md)

### CivicLens RAG — NYC 311 Operations Copilot

Answers NYC 311 documentation questions with validated citations and declines when the evidence is not there. Hosted, non-production demo.

- Built hybrid retrieval combining semantic search and PostgreSQL full-text search with Reciprocal Rank Fusion, plus citation validation, safe abstention, and four allowlisted read-only analytics tools.
- On the November 2026 local Hybrid + OpenAI benchmark (24 questions), reached **83.9% Recall@5** (n=14) versus 73.2% for semantic search, with **100% abstention recall** (6/6) and one false abstention on 18 answerable questions.
- The benchmark is small, curated, and non-blind; results are local, and the hosted demo was not evaluated.

**Methods & tools:** Python, OpenAI API, Sentence Transformers, PostgreSQL/pgvector, FastAPI, Next.js, TypeScript, Docker, pytest; optional LangGraph

**Evidence:** [Live Demo](https://civiclens-rag-nyc311.vercel.app) · [Case Study](https://rihua.dev/projects/civiclens-rag-nyc311) · [Repository](https://github.com/rihua-tech/civiclens-rag-nyc311) · [Evaluation Report](https://github.com/rihua-tech/civiclens-rag-nyc311/blob/main/docs/evaluation-p0-report.md) · [Architecture](https://github.com/rihua-tech/civiclens-rag-nyc311/blob/main/docs/architecture.md)

## Data & Cloud Foundations

### NYC 311 Service Requests Lakehouse

Built an Azure medallion lakehouse that turns raw NYC 311 API data into analytics-ready Delta tables and marts.

- Recorded cloud runs of the Azure Data Factory → ADLS Gen2 → Databricks path, producing bronze, silver, and gold Delta tables with dimensional models and reporting marts.
- Reusable null, duplicate, schema, and row-count checks; pytest, Ruff, and JSON validation run in GitHub Actions.

**Stack:** Azure Data Factory, ADLS Gen2, Azure Databricks, PySpark, Delta Lake, SQL, pytest, GitHub Actions

**Links:** [Case Study](https://rihua.dev/projects/nyc-311-service-requests-lakehouse) · [Repository](https://github.com/rihua-tech/nyc-311-service-requests-lakehouse) · [Execution Proof](https://rihua.dev/projects/nyc-311-service-requests-lakehouse#execution-proof)

### Cloud Flight Fare Pipeline

Built a scheduled AWS batch pipeline that ingests flight fares into S3 and models them in Redshift Serverless with dbt.

- One manual and one scheduled ECS/Fargate run verified in CloudWatch; the daily schedule is disabled to avoid ongoing cost.
- CI runs Ruff, pytest, and dbt build with tests; on Redshift, dbt built four models and passed all 12 tests.

**Stack:** EventBridge Scheduler, ECS/Fargate, S3, Redshift Serverless, dbt, Docker, Python, CloudWatch, GitHub Actions

**Links:** [Case Study](https://rihua.dev/projects/cloud-flight-fare-pipeline) · [Repository](https://github.com/rihua-tech/cloud-flight-fare-pipeline) · [Execution Proof](https://rihua.dev/projects/cloud-flight-fare-pipeline#execution-proof)

## Supporting Analytics & Applications

- **[Travelpayouts Flight Collector](https://github.com/rihua-tech/travelpayouts-flight-collector):** Daily Python API ingestion that saves dated flight-fare CSV snapshots locally, with tests and CI; publishing to GitHub is optional and off by default.
- **[Flight Price Analytics](https://github.com/rihua-tech/flight-price-analytics):** Time-based Buy/Wait classification and fare forecasting with feature engineering and backtesting.
- **[Floral Daily SKU Analysis](https://github.com/rihua-tech/floral_daily_sku_analysis):** Daily sales, margin, promotion, holiday, and waste analysis using Python, SQL, and Power BI.
- **[Sumryze — AI-Powered SEO Reporting Dashboard](https://github.com/rihua-tech/sumryze-saas-website):** SaaS-style SEO reporting dashboard with analytics visualizations and AI-generated summaries. [Live Site](https://sumryze-saas-website.vercel.app/)

## Skills & Methods

- **Programming & Data Analysis:** Python, SQL, R, pandas, NumPy, Power BI, EDA, data visualization
- **Statistics & Experimentation:** Statistical inference, hypothesis testing, confidence intervals, A/B testing, causal inference, Monte Carlo simulation
- **Machine Learning:** scikit-learn, regression, classification, Random Forest, XGBoost, feature engineering, time series forecasting, model evaluation
- **Applied AI & NLP:** PyTorch, Transformers, LLMs, RAG, embeddings, hybrid retrieval, LLM evaluation, citation validation, abstention
- **Software, Data & Cloud:** FastAPI, Next.js, TypeScript, PostgreSQL/pgvector, Git, Docker, pytest, GitHub Actions, AWS, Azure, Databricks, PySpark, dbt

## Portfolio Website Stack

- Next.js / React / TypeScript
- Tailwind CSS
- Vercel deployment and analytics

## Development

```bash
npm ci
npm run dev
npm run lint
npx tsc --noEmit
npm run build
```

Open [http://localhost:3000](http://localhost:3000).

## Deployment

The portfolio is deployed on Vercel; individual project deployments, including CivicLens, use their own documented application architectures.
