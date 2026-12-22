# Data Science & Applied AI Portfolio

[![CI](https://github.com/rihua-tech/data-ai-portfolio/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/rihua-tech/data-ai-portfolio/actions/workflows/ci.yml?query=branch%3Amain)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?logo=vercel)](https://rihua.dev/)

## Overview

I’m Rihua Van Steenburgh. I use predictive modeling, experiments and applied AI to answer practical questions. Each case study explains how I evaluated the approach, what the results support and where the evidence falls short.

[Visit the live portfolio](https://rihua.dev/)

## Selected Projects

### Seattle Building Permit Analytics

How long will a permit take, and how many applications should staff expect each week? I used 194,564 historical records, chronological validation and safeguards against training on outcomes that were not yet known.

- On a retrospective holdout from the second half of 2024, XGBoost reduced processing-time mean absolute error (MAE) by **14.0%** against the permit-type median (56.6 vs. 65.8 days).
- In a 52-week historical backtest for 2025, weekly forecast MAE fell **25.7%** against a seasonal naive baseline (13.2 vs. 17.7 applications per week, rounded). The model underpredicted both peak weeks.

Python, pandas, scikit-learn, XGBoost, pytest

[Case Study](https://rihua.dev/projects/seattle-building-permit-analytics) · [Repository](https://github.com/rihua-tech/permit-processing-analytics) · [Decision Brief](https://github.com/rihua-tech/permit-processing-analytics/blob/main/reports/decision_brief.pdf) · [Regression Holdout Report](https://github.com/rihua-tech/permit-processing-analytics/blob/main/reports/study2/final_report.md) · [Forecasting Report](https://github.com/rihua-tech/permit-processing-analytics/blob/main/reports/phase4/final_report.md)

### CivicLens RAG Operations Copilot

CivicLens answers NYC 311 documentation questions with validated citations and abstains when evidence is insufficient. It combines semantic and PostgreSQL full-text search through reciprocal rank fusion and supports four allowlisted, read-only analytics tools.

- In the November 2026 local Hybrid + OpenAI benchmark, **Recall@5 reached 83.9%** across 14 retrieval questions, compared with 73.2% for semantic search. Abstention recall was **100% (6/6)**, with one false abstention among 18 answerable questions.
- The 24-question benchmark was small, curated and non-blind. The hosted demo is non-production and was excluded from the benchmark.

OpenAI API, Sentence Transformers, PostgreSQL/pgvector, FastAPI, Docker and optional LangGraph

[Live Demo](https://civiclens-rag-nyc311.vercel.app) · [Case Study](https://rihua.dev/projects/civiclens-rag-nyc311) · [Repository](https://github.com/rihua-tech/civiclens-rag-nyc311) · [Evaluation Report](https://github.com/rihua-tech/civiclens-rag-nyc311/blob/main/docs/evaluation-p0-report.md) · [Architecture](https://github.com/rihua-tech/civiclens-rag-nyc311/blob/main/docs/architecture.md)

### Hillstrom Marketing A/B/n Testing

Would either promotional email increase purchases enough to cover its cost? This historical randomized experiment included 64,000 customers.

- The men's and women's emails raised conversion by **0.68 and 0.31 percentage points** versus the no-email control (6.81 and 3.11 additional buyers per 1,000 assigned). Both Holm-adjusted p-values were below 0.001.
- Sample-ratio and balance checks passed. Monte Carlo simulations tested six scenarios with 2,000 repetitions each.
- Break-even costs and contribution are estimates based on explicit assumptions. The study did not observe profit, and the 2008 results may not generalize to current audiences.

Python, SQL, pandas, SciPy, statsmodels, pytest

[Case Study](https://rihua.dev/projects/hillstrom-marketing-ab-testing) · [Repository](https://github.com/rihua-tech/hillstrom-ab-testing) · [Decision Brief](https://github.com/rihua-tech/hillstrom-ab-testing/blob/main/business-decision-brief.pdf) · [Primary Inference Report](https://github.com/rihua-tech/hillstrom-ab-testing/blob/main/reports/primary-inference.md) · [Simulation Validation](https://github.com/rihua-tech/hillstrom-ab-testing/blob/main/reports/simulation-validation.md)

### Financial Complaint Auto-Routing with NLP

This offline research prototype classifies CFPB complaints into eight product categories and refers uncertain cases for human review. It has not been deployed to production.

- Normalized text overlapped with training data in **39.39%** of the original test split (3,876 of 9,840 rows). Group-aware splits reduced overlap to zero.
- On the shared 2024 benchmark of 6,609 complaints, DistilBERT increased macro F1 **from 0.7671 to 0.7949** and routed more cases. TF-IDF + Linear SVM had slightly higher routed accuracy and a lower misroute rate.
- A retrospective 2025 cohort of 30,156 rows showed the same trade-off. Linear SVM remains the temporally validated benchmark and DistilBERT the frozen challenger.

Python, scikit-learn, PyTorch, Transformers, DistilBERT

[Case Study](https://rihua.dev/projects/financial-complaint-auto-routing-nlp) · [Repository](https://github.com/rihua-tech/financial-complaint-auto-routing-nlp) · [Full Project Report](https://github.com/rihua-tech/financial-complaint-auto-routing-nlp/blob/main/Complaint_Routing_NLP_Report.pdf) · [Shared 2024 Evaluation](https://github.com/rihua-tech/financial-complaint-auto-routing-nlp/blob/main/reports/v1_v2_2024_comparison.md) · [2025 Retrospective Evaluation](https://github.com/rihua-tech/financial-complaint-auto-routing-nlp/blob/main/reports/v2_2025_retrospective_results.md)

## Data & Cloud Foundations

### NYC 311 Service Requests Lakehouse

I built an Azure lakehouse that turns raw NYC 311 API data into Delta tables for reporting.

- Recorded cloud runs followed the Azure Data Factory → ADLS Gen2 → Databricks path and produced bronze, silver and gold tables, dimensional models and reporting marts.
- Reusable checks cover nulls, duplicates, schemas and row counts. GitHub Actions runs pytest, Ruff and JSON validation.

Azure Data Factory, ADLS Gen2, Azure Databricks, PySpark, Delta Lake, SQL, pytest, GitHub Actions

[Case Study](https://rihua.dev/projects/nyc-311-service-requests-lakehouse) · [Repository](https://github.com/rihua-tech/nyc-311-service-requests-lakehouse) · [Execution Proof](https://rihua.dev/projects/nyc-311-service-requests-lakehouse#execution-proof)

### Cloud Flight Fare Pipeline

I built a scheduled AWS batch pipeline that ingests flight fares into S3 and models them in Redshift Serverless with dbt.

- CloudWatch confirmed one manual and one scheduled ECS/Fargate run. The daily schedule is disabled to avoid ongoing cost.
- CI runs Ruff, pytest and `dbt build`. On Redshift, dbt built four models and passed all 12 tests.

EventBridge Scheduler, ECS/Fargate, S3, Redshift Serverless, dbt, Docker, Python, CloudWatch, GitHub Actions

[Case Study](https://rihua.dev/projects/cloud-flight-fare-pipeline) · [Repository](https://github.com/rihua-tech/cloud-flight-fare-pipeline) · [Execution Proof](https://rihua.dev/projects/cloud-flight-fare-pipeline#execution-proof)

## Supporting Projects

- **[Travelpayouts Flight Collector](https://github.com/rihua-tech/travelpayouts-flight-collector)** — Daily Python API ingestion that saves dated flight-fare CSV snapshots locally, with tests and CI. Publishing to GitHub is optional and off by default.
- **[Flight Price Analytics](https://github.com/rihua-tech/flight-price-analytics)** — Time-based Buy/Wait classification and fare forecasting with feature engineering and backtesting.
- **[Floral Daily SKU Analysis](https://github.com/rihua-tech/floral_daily_sku_analysis)** — Daily sales, margin, promotion, holiday, and waste analysis using Python, SQL, and Power BI.
- **[Sumryze — AI-Powered SEO Reporting Dashboard](https://github.com/rihua-tech/sumryze-saas-website)** — SaaS-style SEO reporting dashboard with analytics visualizations and AI-generated summaries. [Live Site](https://sumryze-saas-website.vercel.app/)

## Skills & Tools

| Area | Selected methods and tools |
| --- | --- |
| Programming & Analytics | Python, SQL, R, pandas, NumPy, exploratory data analysis, Power BI |
| Statistics & Experimentation | A/B/n testing, confidence intervals, causal inference, Holm correction, Monte Carlo simulation |
| Machine Learning & NLP | scikit-learn, XGBoost, PyTorch, Hugging Face Transformers, forecasting, temporal validation |
| Applied AI & LLM Evaluation | OpenAI API, RAG, hybrid retrieval, PostgreSQL/pgvector, LangGraph, citation validation, abstention |
| Data & Cloud Engineering | AWS S3 and Redshift, Azure, Databricks, PySpark, Delta Lake, dbt |
| Software Engineering | FastAPI, Next.js, TypeScript, REST APIs, Docker, Git, pytest, GitHub Actions |

## Website Features

- Six detailed case studies with evaluation results, diagrams and links to source repositories.
- Responsive layouts, persistent light and dark themes, and self-hosted Inter Variable.
- Keyboard-accessible navigation and an interactive neural network visualization with pause, resume and reduced-motion support.
- Downloadable Data Scientist and Applied AI Engineer resumes, plus email and copy-email actions with a manual fallback.

## Technology Stack

The portfolio uses Next.js App Router, React, TypeScript, Tailwind CSS, Radix UI and next-themes. Vercel hosts the site and provides analytics.

## Local Development

Use Node.js 20.9 or later and npm. Run these commands from the repository root.

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Build & Validation

```bash
npm run lint
npx tsc --noEmit --incremental false
npm run build
npm start
```

The [CI workflow](.github/workflows/ci.yml) installs locked dependencies, runs ESLint and builds the site on pushes and pull requests to `main`. Run the standalone type check locally. Use `npm start` to preview the production build.

## Deployment

The portfolio is deployed on [Vercel](https://rihua.dev/). Individual projects, including CivicLens, have their own deployment instructions and limitations in the linked repositories.

## License

The portfolio uses the [MIT License](LICENSE). Inter Variable is distributed under the [SIL Open Font License 1.1](app/fonts/OFL.txt).
