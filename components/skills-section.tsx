import Link from "next/link"
import { Fragment } from "react"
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
      <ul role="list" className="divide-y divide-border/70">
        {skillGroups.map((group) => {
          const Icon = iconByCategory[group.category]
          return (
            <li
              key={group.category}
              className="grid grid-cols-[1.25rem_minmax(0,1fr)] items-start gap-x-3 py-4 first:pt-0 last:pb-0"
            >
              <Icon className="mt-0.5 size-5 text-primary" aria-hidden="true" />
              <div>
                <h3 className="font-semibold text-foreground">{group.category}</h3>
                <p className="mt-1 font-sans leading-relaxed text-body-foreground">
                  {group.skills.map((skill, index) => (
                    <Fragment key={skill}>
                      {index > 0 && " "}
                      <span className="inline-block max-w-full wrap-anywhere text-balance">
                        {index > 0 && <span aria-hidden="true">{"·\u00a0"}</span>}
                        {skill}
                      </span>
                    </Fragment>
                  ))}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {group.relatedProjects.length === 1 ? "Related project: " : "Related projects: "}
                  {group.relatedProjects.map((project, index) => (
                    <Fragment key={project.href}>
                      {index > 0 && " "}
                      <span className="inline-block max-w-full wrap-anywhere">
                        {index > 0 && <span aria-hidden="true">{"·\u00a0"}</span>}
                        <Link
                          href={project.href}
                          className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                        >
                          {project.label}
                        </Link>
                      </span>
                    </Fragment>
                  ))}
                </p>
              </div>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
