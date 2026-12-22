import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface SectionProps {
  id: string
  title: string
  children: ReactNode
  className?: string
  containerClassName?: string
  showHeader?: boolean
}

export function Section({
  id,
  title,
  children,
  className,
  containerClassName,
  showHeader = true,
}: SectionProps) {
  return (
    <section id={id} className={cn("scroll-mt-[76px] py-12 md:py-16 lg:py-20", className)}>
      <div className={cn("page-width", containerClassName)}>
        {showHeader && (
          <h2 className="section-title mb-7 flex items-center gap-3 md:mb-8 lg:mb-9 before:h-1.5 before:w-7 before:shrink-0 before:rounded-full before:bg-network sm:gap-5 sm:before:w-14 after:h-px after:flex-1 dark:after:bg-linear-to-r dark:after:from-primary dark:after:to-border">
            {title}
          </h2>
        )}
        {children}
      </div>
    </section>
  )
}
