import { Section } from "@/components/Section"

const aboutParagraphs = [
  "My background in web development led me to data science and applied AI. I enjoy turning complex data into practical solutions and building applications that people can use.",
  "I’m particularly interested in how machine learning models perform on new data, how experiments inform decisions, and how AI systems can recognize when they don’t have enough information to answer reliably.",
]
export function AboutSection() {
  return (
    <Section id="about" title="About" className="bg-muted">
      <div className="grid gap-6 lg:grid-cols-[9fr_11fr] lg:gap-14">
        <p className="lead-text text-balance lg:font-medium">{aboutParagraphs[0]}</p>
        <p className="lead-text text-balance lg:text-[1.1875rem]">{aboutParagraphs[1]}</p>
      </div>
    </Section>
  )
}
