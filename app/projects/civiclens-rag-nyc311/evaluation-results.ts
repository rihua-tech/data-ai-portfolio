// Published November 2026 evaluation results from rihua-tech/civiclens-rag-nyc311
// at c4ec0bc9a28cf831eda2fe341435f9a91a48eb5f, docs/evaluation-p0-report.md
// (corrected `p0-report-v2` metric definitions, `issue10-v1` 24-question fixture).
// The August 2026 baseline (docs/evaluation-report.md) used earlier definitions and is
// intentionally not used here.

export const fixture = { total: 24, retrieval: 14, analytics: 4, abstain: 6, answerable: 18 } as const

// "Real local and OpenAI evaluation status", OpenAI (gpt-4o-mini) table.
// Recall@5 was identical in the real-local deterministic-answer run.
// Citation-validity and false-abstention counts follow from the named abstentions:
// semantic abstained on q001 and q023; hybrid and hybrid + rerank abstained on q023.
// q001 and q023 are cited-answer questions, and an abstention carries no citations.
export const strategies = [
  { name: "Semantic", recall: 0.7321, falseAbstentions: 2, validCitations: 12 },
  { name: "Hybrid", recall: 0.8393, falseAbstentions: 1, validCitations: 13, highlight: true },
  { name: "Hybrid + rerank", recall: 0.8214, falseAbstentions: 1, validCitations: 13 },
] as const

export const hybrid = strategies[1]

// Hybrid + OpenAI answer outcomes. Abstention recall 1.0000 (n=6); unsupported answers 0/24.
export const answerOutcomes = [
  {
    label: "Answerable questions",
    total: fixture.answerable,
    correct: { label: "Answered", count: fixture.answerable - hybrid.falseAbstentions },
    error: { label: "False abstention", count: hybrid.falseAbstentions },
  },
  {
    label: "Out-of-scope questions",
    total: fixture.abstain,
    correct: { label: "Abstained", count: 6 },
    error: { label: "Answered", count: 0 },
  },
] as const

export const unsupportedAnswers = 0

// "Comparable regression results": offline deterministic hash-embedding profile,
// before and after the abstention fix. Not comparable with the runs above.
export const abstentionFix = [
  { label: "Abstention recall", before: "3 / 6", after: "6 / 6" },
  { label: "Unsupported answers", before: "3 / 24", after: "0 / 24" },
  { label: "False abstentions", before: "5 / 18", after: "6 / 18" },
  { label: "Citation presence", before: "9 / 14", after: "8 / 14" },
] as const

export function percent(value: number, digits = 2) {
  return `${(value * 100).toFixed(digits)}%`
}
