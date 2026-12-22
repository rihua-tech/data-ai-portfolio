import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { ExperienceSection, EducationSection } from "@/components/background-sections"
import { ProjectsSection } from "@/components/projects-section"
import { SkillsSection } from "@/components/skills-section"
import { AboutSection } from "@/components/about-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <>
      <Navbar />
      <main role="main" className="relative">
        <Hero />
        <ProjectsSection group="featured" />
        <ExperienceSection />
        <EducationSection />
        <ProjectsSection group="foundations" />
        <SkillsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
