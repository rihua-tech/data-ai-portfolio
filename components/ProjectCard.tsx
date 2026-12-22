import Link from "next/link"
import Image from "next/image"
import {
  Blocks,
  BookOpen,
  CircleCheck,
  Clock,
  Database,
  ExternalLink,
  FileCode2,
  FileText,
  Github,
  type LucideIcon,
  ShieldCheck,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { FoundationFlowFigure } from "@/components/foundation-flow-figures"
import { Tag } from "@/components/Tag"
import type { PortfolioProject, ProjectActionKey } from "@/data/projects"
import { cn } from "@/lib/utils"

interface ProjectCardProps {
  project: PortfolioProject
  featured?: boolean
  featuredCompact?: boolean
  /** Secondary "Data & Cloud Foundations" card: Featured shell, code-rendered flow figure, light proof row. */
  foundationCompact?: boolean
  className?: string
}

interface ProjectActionButtonProps {
  href?: string
  label: string
  icon: LucideIcon
  ariaLabel: string
  primary?: boolean
}

function isExternalUrl(href: string) {
  return href.startsWith("http://") || href.startsWith("https://")
}

function ProjectActionButton({ href, label, icon: Icon, ariaLabel, primary }: ProjectActionButtonProps) {
  if (!href) {
    return null
  }

  if (href === "#") {
    return (
      <Button size="sm" variant="outline" disabled>
        <Icon className="size-4" />
        {label}
      </Button>
    )
  }

  if (isExternalUrl(href)) {
    return (
      <Button asChild size="sm" variant={primary ? "default" : "outline"}>
        <a href={href} target="_blank" rel="noopener noreferrer" aria-label={ariaLabel}>
          <Icon className="size-4" aria-hidden="true" />
          {label}
        </a>
      </Button>
    )
  }

  return (
    <Button asChild size="sm" variant={primary ? "default" : "outline"}>
      <Link href={href} aria-label={ariaLabel}>
        <Icon className="size-4" aria-hidden="true" />
        {label}
      </Link>
    </Button>
  )
}

function ProjectActions({ project, primaryAction }: {
  project: PortfolioProject
  primaryAction?: ProjectActionKey
}) {
  const liveLabel = project.liveLabel ?? "Live"
  const actions: Record<
    ProjectActionKey,
    { href?: string; label: string; icon: LucideIcon; ariaLabel: string }
  > = {
    caseStudy: {
      href: project.caseStudyUrl,
      label: "Case Study",
      icon: FileText,
      ariaLabel: `Open the ${project.title} case study`,
    },
    decisionBrief: {
      href: project.decisionBriefUrl,
      label: "Decision Brief",
      icon: FileText,
      ariaLabel: `Open the ${project.title} business decision brief`,
    },
    report: {
      href: project.reportUrl,
      label: "Project Report",
      icon: FileText,
      ariaLabel: `Open the ${project.title} project report`,
    },
    repo: {
      href: project.repoUrl,
      label: "GitHub Repo",
      icon: Github,
      ariaLabel: `Open the ${project.title} GitHub repository`,
    },
    data: {
      href: project.dataUrl,
      label: "Data",
      icon: Database,
      ariaLabel: `Open the ${project.title} data repository`,
    },
    architecture: {
      href: project.architectureUrl,
      label: "Architecture",
      icon: Blocks,
      ariaLabel: `View the ${project.title} architecture`,
    },
    executionProof: {
      href: project.executionProofUrl,
      label: "Proof",
      icon: ShieldCheck,
      ariaLabel: `View the ${project.title} execution proof`,
    },
    docs: {
      href: project.docsUrl,
      label: "Docs",
      icon: BookOpen,
      ariaLabel: `Open the ${project.title} documentation`,
    },
    screenshots: {
      href: project.screenshotsUrl,
      label: "Screenshots",
      icon: ExternalLink,
      ariaLabel: `View the ${project.title} screenshots`,
    },
    mlPipeline: {
      href: project.mlPipelineUrl,
      label: "ML Pipeline",
      icon: FileCode2,
      ariaLabel: `Open the ${project.title} ML pipeline source`,
    },
    sqlAnalysis: {
      href: project.sqlAnalysisUrl,
      label: "SQL Analysis",
      icon: Database,
      ariaLabel: `Open the ${project.title} SQL analysis source`,
    },
    live: {
      href: project.liveUrl,
      label: liveLabel,
      icon: ExternalLink,
      ariaLabel: `${liveLabel}: ${project.title}`,
    },
    comingSoon: {
      href: "#",
      label: "Coming Soon",
      icon: Clock,
      ariaLabel: `${project.title} is coming soon`,
    },
  }

  const actionOrder: ProjectActionKey[] = project.cardActions ?? [
    "caseStudy",
    "repo",
    "data",
    "architecture",
    "executionProof",
    "docs",
    "live",
  ]

  return (
    <>
      {actionOrder.map((actionKey) => {
        const action = actions[actionKey]

        return (
          <ProjectActionButton
            key={actionKey}
            href={action.href}
            label={action.label}
            icon={action.icon}
            ariaLabel={action.ariaLabel}
            primary={actionKey === primaryAction}
          />
        )
      })}
    </>
  )
}

function ProjectStatusBadge({ status }: { status?: string }) {
  if (!status) {
    return null
  }

  return (
    <span className="inline-flex w-fit items-center rounded-full border border-primary/35 bg-badge px-2 py-0.5 text-xs font-medium tracking-wider text-secondary-foreground uppercase">
      {status}
    </span>
  )
}

function ProjectVisual({
  project,
  featured = false,
  featuredCompact = false,
}: {
  project: PortfolioProject
  featured?: boolean
  featuredCompact?: boolean
}) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={project.imageAlt ?? `${project.title} project thumbnail`}
        loading={featuredCompact && (project.featuredOrder ?? Infinity) <= 2 ? "eager" : "lazy"}
        fill
        className={cn(
          "object-center",
          project.imageFit === "contain" ? "object-contain" : "object-cover",
          !featuredCompact && project.imageFit !== "contain" && [
            "motion-safe:transition-transform duration-500",
            featured
              ? "motion-safe:group-hover:scale-[1.02] min-[1100px]:object-contain"
              : "motion-safe:group-hover:scale-105",
          ],
        )}
        sizes={
          featured
            ? "(max-width: 1099px) 100vw, 56vw"
            : "(max-width: 767px) 100vw, (max-width: 1472px) 50vw, 690px"
        }
      />
    )
  }

  return (
    <div className="absolute inset-0 overflow-hidden bg-[radial-gradient(circle_at_20%_20%,color-mix(in_srgb,var(--network)_18%,transparent),transparent_32%),linear-gradient(135deg,var(--card),var(--secondary))]">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:32px_32px] opacity-60" />
      <div className="absolute left-1/2 top-1/2 grid size-32 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-primary/25 bg-background/45 shadow-[0_0_60px_color-mix(in_srgb,var(--network)_16%,transparent)]">
        <Database className="size-12 text-primary" />
      </div>
      <div className="absolute left-8 top-8 grid size-12 place-items-center rounded-lg border border-border/80 bg-card/70 text-primary">
        <FileText className="size-5" />
      </div>
      <div className="absolute bottom-8 right-8 grid size-12 place-items-center rounded-lg border border-border/80 bg-card/70 text-primary">
        <Blocks className="size-5" />
      </div>
    </div>
  )
}

export function ProjectCard({
  project,
  featured = false,
  featuredCompact = false,
  foundationCompact = false,
  className,
}: ProjectCardProps) {
  const compact = featuredCompact || foundationCompact
  const supporting = project.homepageSection === "supporting"
  const homepageHighlights = project.highlights.slice(
    0,
    project.homepageHighlightLimit ?? project.highlights.length,
  )

  if (featured) {
    return (
      <article
        className={cn(
          "group mx-auto w-full max-w-6xl overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/30",
          className,
        )}
      >
        <div
          className={cn(
            "grid gap-0 min-[1100px]:grid-cols-[56%_44%]",
            project.imageAspect === "4:3"
              ? "min-[1100px]:items-start"
              : "min-[1100px]:items-center",
          )}
        >
          <div className="min-[1100px]:self-center">
            <div className={cn(project.imageAspect !== "4:3" && "min-[1100px]:p-3")}>
              <div
                className={cn(
                  "relative w-full overflow-hidden",
                  project.imageAspect === "4:3"
                    ? "aspect-[4/3] p-2 md:p-2"
                    : "aspect-video bg-[#07111d] min-[1100px]:aspect-[3/2]",
                )}
              >
                {project.imageAspect === "4:3" ? (
                  <div className="relative size-full overflow-hidden">
                    <ProjectVisual project={project} featured />
                  </div>
                ) : (
                  <>
                    <ProjectVisual project={project} featured />
                    <div className="absolute inset-0 bg-gradient-to-t from-card/40 to-transparent" />
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center gap-4 p-5 sm:p-6 min-[1100px]:gap-5 min-[1100px]:p-7 xl:p-8">
            <div>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <p className="rounded-full bg-badge px-3 py-1 text-xs leading-normal font-bold tracking-[0.085em] uppercase dark:text-primary">
                  {project.featuredLabel ?? project.topLabel ?? "Data Engineering"}
                </p>
                <ProjectStatusBadge status={project.status} />
              </div>
              <h3 className="text-2xl font-bold text-foreground">{project.title}</h3>
              <p className="reading-text">
                {project.subtitle}
              </p>
            </div>

            {homepageHighlights.length > 0 && (
              <ul className="flex flex-col gap-2">
                {homepageHighlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2 text-[15px] leading-relaxed text-body-foreground sm:text-base"
                  >
                    <span className="mt-1.5 block size-1.5 shrink-0 rounded-full bg-primary" />
                    {highlight}
                  </li>
                ))}
              </ul>
            )}

            {project.stack.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <Tag key={tech}>{tech}</Tag>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2.5">
              <ProjectActions project={project} />
            </div>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article
      className={cn(
        "group flex min-w-0 flex-col overflow-hidden rounded-[18px] border border-border bg-card shadow-[0_6px_20px_rgb(0_0_0/0.04)] transition-colors hover:border-primary/60 dark:hover:border-primary/70",
        compact && "h-full",
        // Supporting cards share the same rows except for the metrics row.
        compact && "md:row-span-7 md:grid md:grid-rows-subgrid md:gap-y-0",
        // Keep text and surface colors in sync when reopening after a theme switch.
        supporting && "transition-[border-color] md:row-span-6 md:grid md:grid-rows-subgrid md:gap-y-0",
        className,
      )}
    >
      <div className={cn(
        "relative overflow-hidden",
        compact ? "aspect-[12/5] border-b border-border bg-[#07111d]" : "aspect-video bg-secondary",
        supporting && "md:aspect-[2/1]",
      )}>
        {foundationCompact && project.flowFigure ? (
          <FoundationFlowFigure
            figure={project.flowFigure}
            className="absolute inset-0"
          />
        ) : (
          <ProjectVisual project={project} featuredCompact={compact} />
        )}
        {!compact && !supporting && (
          <div className="absolute inset-0 bg-gradient-to-t from-card/40 to-transparent" />
        )}
      </div>

      <div className={cn(
        "flex min-w-0 flex-1 flex-col p-5",
        compact && "sm:p-6 xl:p-8",
        compact && "md:row-span-6 md:grid md:grid-rows-subgrid md:gap-y-0",
        supporting && "md:row-span-5 md:grid md:grid-rows-subgrid md:gap-y-0 md:p-6 lg:p-7",
      )}>
        <div className={cn("space-y-3", (compact || supporting) && "md:row-span-3 md:grid md:grid-rows-subgrid md:gap-y-0")}>
          {(project.featuredLabel || project.topLabel || project.status) && (
            <div className="flex flex-wrap items-center gap-2">
              {(project.featuredLabel || project.topLabel) && (
                <p className="rounded-full bg-badge px-3 py-1 text-xs leading-normal font-bold tracking-[0.085em] uppercase dark:text-primary">
                  {project.featuredLabel ?? project.topLabel}
                </p>
              )}
              {!compact && <ProjectStatusBadge status={project.status} />}
            </div>
          )}
          <h3
            className={cn(
              "font-bold tracking-tight text-pretty text-foreground",
              compact ? "text-2xl/[1.3] lg:text-[1.75rem]" : "text-[1.4375rem]/[1.3]",
            )}
          >
            {project.title}
          </h3>
          <p className={cn("reading-text", supporting && "leading-[1.65] text-pretty")}>
            {project.subtitle}
          </p>
        </div>

        {featuredCompact && project.featuredMetrics && (
          <div className="@container mt-5 border-y border-border py-5 lg:mt-6">
            <dl className="grid gap-x-6 gap-y-4 @min-[24rem]:grid-cols-2">
              {project.featuredMetrics.results.map(({ value, label, context }) => (
                <div key={label} className="flex min-w-0 flex-col">
                  <dt className="metric-label mt-1.5 text-foreground">{label}</dt>
                  <dd className="metric-value order-first text-primary">
                    {value}
                  </dd>
                  {context && (
                    <dd className="support-text mt-1.5 text-muted-foreground">{context}</dd>
                  )}
                </div>
              ))}
            </dl>
            {project.featuredMetrics.context && (
              <p className="support-text mt-3 text-muted-foreground">
                {project.featuredMetrics.context}
              </p>
            )}
          </div>
        )}

        {foundationCompact && project.proofPoints && project.proofPoints.length > 0 && (
          <ul className="mt-5 grid gap-x-6 gap-y-4 border-y py-5 lg:mt-6 lg:grid-cols-2" aria-label="Engineering proof">
            {project.proofPoints.slice(0, 2).map(({ label, detail }) => (
              <li key={label} className="flex min-w-0 items-start gap-2">
                <CircleCheck className="mt-0.5 size-4 shrink-0 text-primary/80" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="metric-label text-foreground">{label}</p>
                  <p className="support-text mt-1.5 text-muted-foreground">{detail}</p>
                </div>
              </li>
            ))}
          </ul>
        )}

        {(!featuredCompact || !project.featuredMetrics) && homepageHighlights.length > 0 && project.showHighlights && (
          <ul className="mt-3.5 flex flex-col gap-2">
            {homepageHighlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2 text-[15px] leading-relaxed text-body-foreground sm:text-base"
              >
                <span className="mt-1.5 block size-1.5 shrink-0 rounded-full bg-primary" />
                {highlight}
              </li>
            ))}
          </ul>
        )}

        {project.stack.length > 0 && (
          <div className={cn(
            // Inline tags let the browser balance lines without stretching individual labels.
            "mt-5 lg:mt-6",
            foundationCompact ? "flex flex-wrap content-start gap-2" : "-mr-2 -mb-2 text-balance",
          )}>
            {(featuredCompact ? project.stack.slice(0, 6) : project.stack).map((tech) => (
              <Tag key={tech} className={foundationCompact ? undefined : "mr-2 mb-2 max-w-[calc(100%-0.5rem)] align-top"}>
                {tech}
              </Tag>
            ))}
          </div>
        )}

        <div className={cn(
          "flex flex-wrap content-start items-center gap-2.5 pt-5 lg:gap-3 lg:pt-6",
          supporting && "[&>a]:transition-[border-color] md:max-lg:[&>a]:px-2 md:max-lg:[&>a]:text-[0.9375rem]",
          !compact && !supporting && "mt-auto",
        )}>
          <ProjectActions
            project={project}
            primaryAction={compact ? project.primaryCardAction ?? "caseStudy" : undefined}
          />
        </div>
      </div>
    </article>
  )
}
