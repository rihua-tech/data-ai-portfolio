import Image from "next/image"
import { ArrowRight, Github, Linkedin, Mail, MapPin } from "lucide-react"
import { HeroVisual } from "@/components/hero-visual"
import { NeuralArt } from "@/components/neural-art"
import { EMAIL_HREF } from "@/lib/contact"

const LINKEDIN_URL = "https://www.linkedin.com/in/rihua/"

export function Hero() {
  return (
    <section aria-labelledby="intro" className="hero page-width grid items-center gap-y-6 py-8 md:grid-cols-[53%_47%] md:max-lg:py-12">
      <div className="@container min-w-0">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-muted-foreground sm:gap-x-6 sm:text-base">
          <span className="inline-flex items-center gap-2 rounded-full bg-badge px-3.5 py-1.5 text-foreground">
            <span className="size-2.5 rounded-full bg-primary" />
            Open to work
          </span>
          <span className="inline-flex items-center gap-2">
            <MapPin className="size-5" aria-hidden="true" /> Atlanta Metro, GA
          </span>
        </div>
        <p className="mt-5 text-xl/normal font-medium sm:text-2xl lg:mt-6 xl:text-[1.625rem]">
          Hi, I’m <span className="text-primary">Rihua</span>.
        </p>
        <h1 id="intro" className="mt-3 text-[clamp(2.25rem,11vw,3rem)]/[1.11] font-bold tracking-[-0.035em] text-balance md:text-[clamp(2.5rem,8.75cqi,4.25rem)] lg:mt-4">
          I turn data into decisions people can <span className="text-primary">trust.</span>
        </h1>
        <p className="mt-5 text-[clamp(1.25rem,4.2cqi,2rem)]/[1.3] font-semibold tracking-tight lg:mt-6">
          Data Scientist{" "}
          <span className="hidden font-normal text-muted-foreground @min-[30rem]:inline">| </span>
          <span className="block text-balance @min-[30rem]:inline">Applied AI &amp; Machine Learning</span>
        </p>
        <p className="lead-text mt-4 text-[1.0625rem] leading-[1.65] md:pr-6 lg:pr-8 lg:text-[1.25rem]">
          I build predictive models and AI applications, with a focus on experimentation,
          forecasting, natural language processing (NLP), and retrieval-augmented generation (RAG).
        </p>
        <p className="mt-4 text-base/normal font-[450] text-balance text-muted-foreground lg:text-[1.0625rem] xl:text-lg">
          M.S. in Information Technology (Data Analytics){" "}
          <span className="block whitespace-nowrap @min-[31rem]:inline">
            <span className="hidden @min-[31rem]:inline">· </span>GPA 4.0
          </span>
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-3 max-[360px]:gap-x-1 lg:mt-8 lg:gap-x-4">
          <a
            href="#projects"
            className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[14px] bg-primary px-5 font-semibold text-primary-foreground hover:bg-primary-hover max-[360px]:gap-1 max-[360px]:px-2 max-[360px]:text-[0.9375rem] lg:mr-2 lg:min-h-14 lg:gap-3 lg:px-8 lg:text-lg"
          >
            View projects <ArrowRight className="size-5 sm:size-6" aria-hidden="true" />
          </a>
          <div className="flex flex-wrap gap-1 max-[360px]:gap-0 lg:gap-3">
            {[
              { label: "LinkedIn", href: LINKEDIN_URL, Icon: Linkedin },
              { label: "GitHub", href: "https://github.com/rihua-tech", Icon: Github },
              { label: "Email me", href: EMAIL_HREF, Icon: Mail },
            ].map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={href === EMAIL_HREF ? undefined : "_blank"}
                rel={href === EMAIL_HREF ? undefined : "noopener noreferrer"}
                className="grid size-11 place-items-center rounded-xl border border-transparent hover:bg-secondary hover:text-primary lg:size-[3.25rem] dark:border-input"
              >
                <Icon className="size-6 lg:size-7" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <HeroVisual>
        <NeuralArt />
        <Image
          src="/profile/rihua-headshot.jpg"
          alt="Portrait of Rihua Van Steenburgh"
          width={1254}
          height={1254}
          preload
          sizes="(min-width: 1472px) 410px, (min-width: 768px) 29vw, (min-width: 480px) 272px, 62vw"
          className="hero-portrait rounded-full border-[6px] border-card bg-secondary object-cover object-[50%_30%] shadow-[0_10px_38px_var(--primary)] shadow-primary/10 dark:border-primary/60 dark:shadow-[0_0_54px_var(--primary)] dark:shadow-primary/10"
        />
      </HeroVisual>
    </section>
  )
}
