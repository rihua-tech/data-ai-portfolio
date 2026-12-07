import { Github, Linkedin, Mail } from "lucide-react"
import { Section } from "@/components/Section"
import { Button } from "@/components/ui/button"

const EMAIL_ADDRESS = "rihuavan@gmail.com"
const EMAIL_SUBJECT = "Data Scientist Opportunity"
const EMAIL_HREF = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(EMAIL_SUBJECT)}`
const LINKEDIN_URL = "https://www.linkedin.com/in/rihua/"

export function ContactSection() {
  return (
    <Section id="contact" title="Contact" className="py-8 text-left md:py-10">
      <p className="mb-6 max-w-prose text-pretty text-body-foreground">
        I’m open to Data Scientist and Applied AI Engineer opportunities. If my background and
        projects align with your team’s needs, I’d be happy to connect.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <Button asChild variant="outline" size="lg">
          <a
            href={EMAIL_HREF}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Mail className="size-4" />
            Email me
          </a>
        </Button>
        <Button asChild variant="outline" size="lg">
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Linkedin className="size-4" />
            LinkedIn
          </a>
        </Button>
        <Button asChild variant="outline" size="lg">
          <a
            href="https://github.com/rihua-tech"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github className="size-4" />
            GitHub
          </a>
        </Button>
      </div>
    </Section>
  )
}
