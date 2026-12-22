import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import type { LucideIcon } from "lucide-react"
import { ArrowLeft, CheckCircle2, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function CaseReturnLink({ section }: { section: "projects" | "foundations" }) {
  return (
    <Link
      href={`/#${section}`}
      className="mb-4 inline-flex min-h-11 items-center gap-2 text-base font-medium text-muted-foreground transition-colors hover:text-foreground hover:underline"
    >
      <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
      {section === "projects" ? "Back to Selected Projects" : "Back to Data & Cloud Foundations"}
    </Link>
  )
}

export function CaseSurface({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/25 sm:p-6",
        className,
      )}
    >
      {children}
    </div>
  )
}

export function CaseSection({
  id,
  eyebrow,
  title,
  description,
  children,
}: {
  id?: string
  eyebrow: string
  title: string
  description?: string
  children: ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-24 px-6 py-10 md:py-14">
      <div className="mx-auto max-w-6xl">
        <div className="mb-7 max-w-3xl">
          <p className="font-mono text-xs tracking-[0.28em] text-primary uppercase">
            {eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
            {title}
          </h2>
          {description && (
            <p className="mt-4 text-base leading-relaxed text-body-foreground">
              {description}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  )
}

export function CaseAction({
  href,
  label,
  icon: Icon,
  primary = false,
}: {
  href: string
  label: string
  icon: LucideIcon
  primary?: boolean
}) {
  const content = (
    <>
      <Icon className="size-4" aria-hidden="true" />
      {label}
    </>
  )

  if (href.startsWith("http://") || href.startsWith("https://")) {
    return (
      <Button asChild size="lg" variant={primary ? "default" : "outline"}>
        <a href={href} target="_blank" rel="noopener noreferrer">
          {content}
        </a>
      </Button>
    )
  }

  return (
    <Button asChild size="lg" variant={primary ? "default" : "outline"}>
      <Link href={href}>{content}</Link>
    </Button>
  )
}

export function MetricGrid({
  metrics,
}: {
  metrics: Array<{ value: string; label: string; detail?: string }>
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {metrics.map((metric) => (
        <CaseSurface key={`${metric.label}-${metric.value}`} className="h-full">
          <p className="text-3xl font-semibold tracking-tight text-primary">
            {metric.value}
          </p>
          <p className="mt-2 font-medium text-foreground">{metric.label}</p>
          {metric.detail && (
            <p className="mt-1 support-text text-body-foreground">
              {metric.detail}
            </p>
          )}
        </CaseSurface>
      ))}
    </div>
  )
}

export function FigurePanel({
  src,
  alt,
  width,
  height,
  caption,
}: {
  src: string
  alt: string
  width: number
  height: number
  caption: string
}) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-border bg-card">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="h-auto w-full"
        sizes="(max-width: 768px) 100vw, 1100px"
      />
      <figcaption className="border-t border-border bg-muted px-5 py-3 support-text text-body-foreground">
        {caption}
      </figcaption>
    </figure>
  )
}

/**
 * Body section used by the case-study pages: top rule, compact heading, no eyebrow.
 * Mirrors the local `Section` helper in the Featured case-study pages.
 */
export function CaseStudySection({
  id,
  title,
  children,
  className,
}: {
  id: string
  title: string
  children: ReactNode
  className?: string
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn("case-section", className)}
    >
      <h2 id={`${id}-heading`}>
        {title}
      </h2>
      {children}
    </section>
  )
}

/**
 * Bordered figure card with optional title and caption.
 * Mirrors the local `Figure` helper in the Featured case-study model-figures files.
 */
export function CaseFigure({
  id,
  title,
  caption,
  children,
  className,
}: {
  id?: string
  title?: string
  caption?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <figure
      id={id}
      className={cn(
        "min-w-0 scroll-mt-24 self-start rounded-xl border border-border bg-card p-3 sm:p-5",
        className,
      )}
    >
      {title && <p className="mb-3 font-semibold text-foreground">{title}</p>}
      {children}
      {caption && (
        <figcaption className="mt-3 border-t border-border pt-3 support-text text-body-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}

/**
 * Keeps a wide diagram (e.g. a code-rendered flow figure) at a readable size on
 * phones: below `sm` the content holds a minimum width and the frame scrolls
 * sideways with a small "Scroll →" hint; from `sm` up it scales to fit.
 */
export function CaseScrollableFigure({
  label,
  children,
  className,
}: {
  label: string
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <div
        role="region"
        aria-label={label}
        tabIndex={0}
        className="overflow-x-auto rounded-lg border border-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:overflow-hidden"
      >
        <div className="min-w-[640px] sm:min-w-0">{children}</div>
      </div>
      <p className="text-right text-sm text-muted-foreground sm:hidden" aria-hidden="true">
        Scroll →
      </p>
    </div>
  )
}

/**
 * Linked screenshot thumbnail for an Execution Proof grid; render inside a `<ul>`.
 * The image is decorative (`alt=""`) because the visible title already names the
 * link, so screen readers don't hear the title twice before the caption.
 */
export function CaseProofThumbnail({
  title,
  src,
  caption,
}: {
  title: string
  src: string
  caption: string
}) {
  return (
    <li className="min-w-0">
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        className="group block h-full overflow-hidden rounded-xl border border-input bg-card transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <span className="relative block aspect-[16/10] overflow-hidden bg-secondary">
          <Image
            src={src}
            alt=""
            fill
            unoptimized
            sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 25vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </span>
        <span className="block p-3">
          <span className="flex items-center gap-1.5 text-base font-semibold text-foreground">
            {title}
            <ExternalLink className="size-3.5 text-primary" aria-hidden="true" />
            <span className="sr-only">(opens full-size screenshot)</span>
          </span>
          <span className="mt-2 block support-text text-body-foreground">{caption}</span>
        </span>
      </a>
    </li>
  )
}

export function CaseBulletList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-body-foreground">
          <CheckCircle2
            className="mt-0.5 size-5 shrink-0 text-primary"
            aria-hidden="true"
          />
          <span className="reading-text">{item}</span>
        </li>
      ))}
    </ul>
  )
}
