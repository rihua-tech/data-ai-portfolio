import { Github, Linkedin, Mail } from "lucide-react"
import { Section } from "@/components/Section"
import { CopyEmail } from "@/components/copy-email"
import { Button } from "@/components/ui/button"
import { EMAIL_HREF } from "@/lib/contact"

const LINKEDIN_URL = "https://www.linkedin.com/in/rihua/"

export function ContactSection() {
  return (
    <Section id="contact" title="Contact">
      <p className="lead-text mb-7 text-balance">
        Have a question about one of my projects or an opportunity to discuss? I’d be happy to hear from you.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <Button asChild size="lg">
          <a href={EMAIL_HREF}>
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
      <CopyEmail />
    </Section>
  )
}
