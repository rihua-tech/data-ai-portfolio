import { ChevronDown } from "lucide-react"
import { projects } from "@/data/projects"
import { ProjectCard } from "@/components/ProjectCard"
import { Section } from "@/components/Section"

const featured = projects
  .filter((project) => project.homepageFeatured)
  .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99))
const foundations = projects.filter(
  (project) => !project.homepageFeatured && project.homepageSection === "foundations",
)
const supporting = projects.filter(
  (project) => !project.homepageFeatured && project.homepageSection === "supporting",
)

export function ProjectsSection({ group }: { group: "featured" | "foundations" }) {
  const isFeatured = group === "featured"

  return (
    <Section
      id={isFeatured ? "projects" : "foundations"}
      title={isFeatured ? "Selected Projects" : "Data & Cloud Foundations"}
      className="bg-muted"
    >
      <div className="grid gap-8 md:grid-cols-2 md:gap-x-6 lg:gap-x-9 lg:gap-y-10">
        {(isFeatured ? featured : foundations).map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
            featuredCompact={isFeatured}
            foundationCompact={!isFeatured && Boolean(project.flowFigure)}
          />
        ))}
      </div>
      {!isFeatured && supporting.length > 0 && (
        <details className="group/more mt-9">
          <summary className="flex min-h-12 w-fit cursor-pointer items-center text-xl font-semibold text-primary hover:underline md:text-[1.375rem]">
            <h2 className="flex items-center gap-3">
              Supporting Analytics &amp; Applications
              <ChevronDown aria-hidden="true" className="shrink-0 group-open/more:rotate-180" />
            </h2>
          </summary>
          <div className="mt-6 grid gap-6 md:grid-cols-2 md:gap-7 lg:gap-8">
            {supporting.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </details>
      )}
    </Section>
  )
}
