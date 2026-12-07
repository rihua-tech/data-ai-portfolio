import Image from "next/image"
import { ArrowDown, FileText, Github, Linkedin, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

const RESUME_URL = "/Rihua_Van_Steenburgh_Resume.pdf"
const LINKEDIN_URL = "https://www.linkedin.com/in/rihua/"
const EMAIL_ADDRESS = "rihuavan@gmail.com"
const EMAIL_SUBJECT = "Data Scientist Opportunity"
const EMAIL_HREF = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(EMAIL_SUBJECT)}`

export function Hero() {
  return (
    <section className="relative flex items-center justify-center px-6 pt-10 pb-12 sm:pt-12 sm:pb-14 lg:pt-10 lg:pb-10">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 text-center lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12 lg:text-left">
        <div className="min-w-0">
          <div className="mb-5 flex justify-center lg:justify-start">
            <p className="rounded-full border border-border bg-background/70 px-3 py-1.5 text-balance font-mono text-xs font-medium tracking-[0.28em] text-primary uppercase shadow-sm backdrop-blur-sm sm:px-4">
              {"EXPERIMENTATION •\u00a0TIME SERIES FORECASTING •\u00a0NLP •\u00a0RAG"}
            </p>
          </div>

          <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight text-foreground md:text-[2.75rem] xl:text-[3rem]">
            Data Scientist building reliable
            <br className="hidden lg:block" />{" "}
            ML and applied AI systems
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-body-foreground lg:mx-0">
            I use statistical inference, experimentation, forecasting, and predictive modeling to
            support data-driven decisions. I build and evaluate NLP and RAG applications with a
            focus on reliability and reproducibility.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start [&>a]:min-h-11">
            <Button asChild size="lg">
              <a href="#projects">
                <ArrowDown className="size-4" aria-hidden="true" />
                View Projects
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={RESUME_URL} target="_blank" rel="noopener noreferrer">
                <FileText className="size-4" aria-hidden="true" />
                Resume
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                <Linkedin className="size-4" aria-hidden="true" />
                LinkedIn
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="https://github.com/rihua-tech" target="_blank" rel="noopener noreferrer">
                <Github className="size-4" aria-hidden="true" />
                GitHub
              </a>
            </Button>
            <Button asChild variant="link" size="lg" className="text-muted-foreground hover:text-primary">
              <a href={EMAIL_HREF} target="_blank" rel="noopener noreferrer">
                <Mail className="size-4" aria-hidden="true" />
                Email me
              </a>
            </Button>
          </div>
        </div>

        <div className="relative mx-auto flex size-40 justify-center lg:size-[216px]">
          <div className="absolute inset-2 rounded-full bg-primary/10 blur-2xl" aria-hidden="true" />
          <Image
            src="/profile/rihua-headshot.jpg"
            alt="Portrait of Rihua Van Steenburgh"
            width={720}
            height={880}
            sizes="(min-width: 1024px) 216px, 160px"
            className="relative size-full rounded-full border border-primary/25 object-cover object-center shadow-[0_0_32px_rgba(45,212,191,0.10)]"
          />
        </div>
      </div>
    </section>
  )
}
