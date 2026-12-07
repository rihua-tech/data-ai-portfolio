// Published aggregate evaluation data from rihua-tech/financial-complaint-auto-routing-nlp
// at 93ae7f729d47b0c999c380c746a9965ab94febba.
export const sharedRows = 6609
export const primaryRows = 30156

// reports/v1_v2_2024_comparison.md
export const sharedBenchmark = [
  { model: "V1", name: "TF-IDF + Linear SVM", macroF1: "0.7671", accuracy: "87.12%", correct: 4839, incorrect: 253, review: 1517 },
  { model: "V2", name: "DistilBERT", macroF1: "0.7949", accuracy: "88.82%", correct: 5121, incorrect: 283, review: 1205 },
] as const

// reports/v2_2025_retrospective_results.md, primary leakage-resistant cohort only.
export const retrospective = [
  { model: "V1", macroF1: "0.7527", correct: 20125, incorrect: 1742 },
  { model: "V2", macroF1: "0.7620", correct: 20945, incorrect: 1886 },
] as const

type RouteCounts = { correct: number; incorrect: number }

export function percent(count: number, total: number) {
  return `${((count / total) * 100).toFixed(2)}%`
}

export function routingMetrics({ correct, incorrect }: RouteCounts, evaluated: number) {
  const routed = correct + incorrect
  return {
    coverage: percent(routed, evaluated),
    routedAccuracy: percent(correct, routed),
    misrouteRate: percent(incorrect, routed),
  }
}

// Category rates as published in the primary category-level routing risk table.
export const selectedCategoryRisk = [
  { name: "Overall", rates: retrospective.map(({ correct, incorrect }) => (incorrect / (correct + incorrect)) * 100) },
  { name: "Debt Collection", rates: [23.56, 29.84] },
  { name: "Student Loan", rates: [16.67, 32.08] },
] as const
