import { BriefcaseBusiness, GraduationCap } from "lucide-react"
import { Section } from "@/components/Section"

const education = [
  {
    school: "Middle Georgia State University",
    degree: "M.S. in Information Technology (Data Analytics)",
    date: "Dec 2026",
    gpa: "4.00",
  },
  {
    school: "Gwinnett Technical College",
    degree: "A.A.S. in Website Design and Development",
    date: "Dec 2024",
    gpa: "3.96",
  },
]

export function ExperienceSection() {
  return (
    <Section id="experience" title="Experience" className="pb-0 md:py-14 md:pb-0 lg:py-16 lg:pb-0">
      <div className="flex items-start gap-4 border-b pb-12 md:pb-14 lg:pb-16">
        <BriefcaseBusiness aria-hidden="true" className="mt-1 shrink-0 text-primary" />
        <div className="flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
            <h3 className="entry-title">IT Intern · Fulton County Government</h3>
            <p className="font-[550] text-primary">Jan 2024 – Apr 2024</p>
          </div>
          <p className="reading-text mt-3">
            Standardized IT asset and network inventory records and reviewed technical documentation for inconsistencies.
          </p>
        </div>
      </div>
    </Section>
  )
}

export function EducationSection() {
  return (
    <Section id="education" title="Education" className="md:py-14 lg:py-16">
      <div className="grid gap-8 md:grid-cols-2 lg:gap-9">
        {education.map(({ school, degree, date, gpa }) => (
          <div key={school} className="flex items-start gap-4">
            <GraduationCap aria-hidden="true" className="mt-1 shrink-0 text-primary" />
            <div>
              <h3 className="entry-title">{school}</h3>
              <p className="reading-text mt-3">{degree}</p>
              <p className="mt-3 font-[550] text-primary">{date} · GPA {gpa}/4.00</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
