import Link from "next/link"
import {
  BarChart3,
  BrainCircuit,
  Cpu,
  FlaskConical,
  Layers,
  Workflow,
  type LucideIcon,
} from "lucide-react"
import { Section } from "@/components/Section"
import { skillGroups, type SkillCategory } from "@/data/skills"

const iconByCategory: Record<SkillCategory, LucideIcon> = {
  "Programming & Analytics": Layers,
  "Machine Learning & NLP": BrainCircuit,
  "Statistics & Experimentation": FlaskConical,
  "Applied AI & LLM Evaluation": Workflow,
  "Data & Cloud Engineering": BarChart3,
  "Software Engineering": Cpu,
}

export function SkillsSection() {
  return (
    <Section id="skills" title="Skills & Tools">
      <ul role="list" className="grid gap-y-8 md:grid-cols-2 md:gap-x-8 lg:gap-x-14 lg:gap-y-10">
        {skillGroups.map((group) => {
          const Icon = iconByCategory[group.category]
          return (
            <li
              key={group.category}
              className="grid grid-cols-[1.25rem_minmax(0,1fr)] items-start gap-x-3 border-t pt-6 lg:row-span-2 lg:grid-rows-subgrid lg:gap-y-0"
            >
              <Icon className="mt-1 size-5 text-primary" aria-hidden="true" />
              <div>
                <h3 className="text-xl/[1.35] font-[650] text-balance lg:text-[1.375rem]">{group.category}</h3>
                <div className="reading-text mt-3 space-y-2 leading-[1.75]">
                  {group.skills.map((skills) => (
                    <ul key={skills[0]} role="list" className="text-balance">
                      {skills.map((skill, index) => (
                        <li key={skill} className="mr-2 inline-block max-w-full text-pretty last:mr-0">
                          {skill}{index < skills.length - 1 && ","}
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              </div>
              <p className="support-text col-start-2 flex flex-wrap gap-x-3 gap-y-1.5 pt-4 text-muted-foreground">
                <span>{group.relatedProjects.length === 1 ? "Related project:" : "Related projects:"}</span>
                {group.relatedProjects.map((project) => (
                  <Link
                    key={project.href}
                    href={project.href}
                    className="font-[550] text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {project.label}
                  </Link>
                ))}
              </p>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
