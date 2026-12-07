"use client"

import { ChevronDown, Download, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const RESUMES = [
  {
    role: "Data Scientist",
    description: "Statistics · Machine Learning · Forecasting",
    href: "/resumes/Rihua_Van_Steenburgh_Data_Scientist_Resume.pdf",
    filename: "Rihua_Van_Steenburgh_Data_Scientist_Resume.pdf",
  },
  {
    role: "Applied AI Engineer",
    description: "RAG · LLMs · AI Applications",
    href: "/resumes/Rihua_Van_Steenburgh_Applied_AI_Engineer_Resume.pdf",
    filename: "Rihua_Van_Steenburgh_Applied_AI_Engineer_Resume.pdf",
  },
] as const

export function ResumeMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button type="button" variant="outline" size="lg" className="group min-h-11">
          <FileText className="size-4" aria-hidden="true" />
          Resume
          <ChevronDown
            className="size-3.5 transition-transform group-data-[state=open]:rotate-180"
            aria-hidden="true"
          />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        sideOffset={8}
        collisionPadding={16}
        className="w-80 max-w-[calc(100vw-2rem)] border-border/80 bg-popover/95 p-1.5 shadow-xl backdrop-blur"
      >
        <DropdownMenuLabel className="px-2.5 py-2 text-xs font-semibold tracking-wide text-muted-foreground">
          Download resume (PDF)
        </DropdownMenuLabel>
        {RESUMES.map((resume) => (
          <DropdownMenuItem
            key={resume.role}
            asChild
            className="group h-auto cursor-pointer gap-3 rounded-md px-2.5 py-2.5 focus:bg-primary/10 focus:text-foreground focus:ring-1 focus:ring-primary/50"
          >
            <a
              href={resume.href}
              download={resume.filename}
              aria-label={`Download ${resume.role} resume (PDF)`}
            >
              <FileText className="size-4 text-primary" aria-hidden="true" />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium">{resume.role}</span>
                <span className="block truncate text-[11px] leading-4 text-muted-foreground group-focus:text-foreground/70">
                  {resume.description}
                </span>
              </span>
              <Download
                className="size-4 text-muted-foreground group-focus:text-primary"
                aria-hidden="true"
              />
            </a>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
