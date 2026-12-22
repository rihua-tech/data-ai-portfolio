import type { ComponentPropsWithoutRef } from "react"
import { cn } from "@/lib/utils"

type TagProps = ComponentPropsWithoutRef<"span">

export function Tag({ className, children, ...props }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md max-w-full bg-secondary px-3 py-1.5 text-[0.8125rem]/[1.45] font-[550] sm:text-sm text-secondary-foreground",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  )
}
