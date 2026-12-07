import { Section } from "@/components/Section"

const aboutParagraphs = [
  "I focus on data science, machine learning, and applied AI, with hands-on project experience in statistical inference, A/B testing, predictive modeling, time series forecasting, NLP, and RAG applications. I emphasize rigorous evaluation, reproducibility, and evidence-driven decision-making.",
  "I am completing an M.S. in Information Technology with a concentration in Data Analytics at Middle Georgia State University (expected December 2026). I also hold an A.A.S. in Website Design and Development.",
  "My background in software development and cloud data engineering across AWS and Azure enables me to build end-to-end solutions—from data preparation and statistical analysis to model development, evaluation, APIs, and deployed AI applications.",
]
export function AboutSection() {
  return (
    <Section id="about" title="About" className="py-8 text-left md:py-10">
      <div className="space-y-4">
        {aboutParagraphs.map((paragraph) => (
          <p
            key={paragraph}
            className="max-w-[80ch] text-pretty text-base leading-8 text-body-foreground md:text-lg"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </Section>
  )
}
