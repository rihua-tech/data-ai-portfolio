export type SkillCategory =
  | "Programming & Analytics"
  | "Statistics & Experimentation"
  | "Machine Learning & NLP"
  | "Applied AI & LLM Evaluation"
  | "Data & Cloud Engineering"
  | "Software Engineering"

export interface SkillGroup {
  category: SkillCategory
  skills: string[]
  relatedProjects: { label: string; href: string }[]
}

const relatedProjects = {
  seattle: { label: "Seattle Permits", href: "/projects/seattle-building-permit-analytics" },
  lakehouse: { label: "NYC 311 Lakehouse", href: "/projects/nyc-311-service-requests-lakehouse" },
  hillstrom: { label: "Hillstrom A/B/n Testing", href: "/projects/hillstrom-marketing-ab-testing" },
  complaintRouting: { label: "Financial Complaint Routing", href: "/projects/financial-complaint-auto-routing-nlp" },
  civicLens: { label: "CivicLens RAG", href: "/projects/civiclens-rag-nyc311" },
  flightFare: { label: "Cloud Flight Fare", href: "/projects/cloud-flight-fare-pipeline" },
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Programming & Analytics",
    skills: [
      "Python",
      "SQL",
      "R",
      "pandas",
      "NumPy",
      "Data Cleaning",
      "Exploratory Data Analysis (EDA)",
      "Data Visualization",
      "Power BI",
    ],
    relatedProjects: [relatedProjects.seattle, relatedProjects.lakehouse, relatedProjects.hillstrom],
  },
  {
    category: "Statistics & Experimentation",
    skills: [
      "A/B/n Testing",
      "Hypothesis Testing",
      "Confidence Intervals",
      "Causal Inference",
      "Holm Correction",
      "Monte Carlo Simulation",
    ],
    relatedProjects: [relatedProjects.hillstrom],
  },
  {
    category: "Machine Learning & NLP",
    skills: [
      "scikit-learn",
      "XGBoost",
      "Random Forest",
      "PyTorch",
      "Hugging Face Transformers",
      "Regression",
      "Classification",
      "Time Series Forecasting",
      "Feature Engineering",
      "Model Evaluation",
      "Temporal Validation",
      "Leakage-Safe Evaluation",
    ],
    relatedProjects: [relatedProjects.seattle, relatedProjects.complaintRouting],
  },
  {
    category: "Applied AI & LLM Evaluation",
    skills: [
      "OpenAI API",
      "RAG",
      "Embeddings",
      "Hybrid Retrieval",
      "PostgreSQL/pgvector",
      "LangGraph",
      "Structured Outputs",
      "Retrieval & LLM Evaluation",
      "AI Guardrails (Citation Validation, Abstention)",
    ],
    relatedProjects: [relatedProjects.civicLens],
  },
  {
    category: "Data & Cloud Engineering",
    skills: ["AWS (S3, Redshift)", "Azure", "Databricks", "PySpark", "dbt", "Delta Lake", "ETL/ELT"],
    relatedProjects: [relatedProjects.lakehouse, relatedProjects.flightFare],
  },
  {
    category: "Software Engineering",
    skills: ["FastAPI", "Next.js", "TypeScript", "REST APIs", "Docker", "Git", "pytest", "GitHub Actions (CI/CD)"],
    relatedProjects: [relatedProjects.civicLens, relatedProjects.flightFare],
  },
]
