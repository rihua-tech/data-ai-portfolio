"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { useTheme } from "next-themes"
import { Menu, Moon, Sun, X } from "lucide-react"
import { ResumeMenu } from "@/components/resume-menu"

const navLinks = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "About", href: "#about" },
]
const mobileLinks = [...navLinks, { label: "Skills", href: "#skills" }, { label: "Contact", href: "#contact" }]

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="grid size-[44px] shrink-0 place-items-center rounded-full hover:bg-secondary"
    >
      <span className="dark:hidden">
        <Moon aria-hidden="true" />
        <span className="sr-only">Switch to dark theme</span>
      </span>
      <span className="hidden dark:block">
        <Sun aria-hidden="true" />
        <span className="sr-only">Switch to light theme</span>
      </span>
    </button>
  )
}

export function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const desktop = window.matchMedia("(min-width: 64rem)")
    function closeOnDesktop() {
      if (desktop.matches) setMobileOpen(false)
    }
    function closeOutside(event: Event) {
      if (event.target instanceof Element && event.target.closest('[data-slot="dropdown-menu-content"]')) return
      if (event.target instanceof Node && !header.current?.contains(event.target)) {
        setMobileOpen(false)
      }
    }
    desktop.addEventListener("change", closeOnDesktop)
    document.addEventListener("pointerdown", closeOutside)
    document.addEventListener("focusin", closeOutside)
    return () => {
      desktop.removeEventListener("change", closeOnDesktop)
      document.removeEventListener("pointerdown", closeOutside)
      document.removeEventListener("focusin", closeOutside)
    }
  }, [mobileOpen])

  const resolveHref = (href: string) => (pathname === "/" ? href : `/${href}`)

  return (
    <header
      ref={header}
      className={`@container sticky top-0 z-50 bg-background backdrop-blur-md ${scrolled ? "shadow-sm ring-1 ring-border" : ""}`}
      onKeyDown={(event) => {
        if (event.key === "Escape" && mobileOpen && !event.defaultPrevented) {
          setMobileOpen(false)
          menuButton.current?.focus()
        }
      }}
    >
      <nav aria-label="Main" className="page-width flex min-h-16 items-center @min-[64rem]:min-h-[76px]">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="mr-auto min-w-0 pr-2 wrap-anywhere text-[clamp(1rem,4.8vw,1.875rem)] leading-tight font-bold tracking-[-0.015em] @min-[64rem]:text-[clamp(1.5rem,2.1vw,2rem)]"
        >
          Rihua Van Steenburgh
        </Link>
        <ul className="hidden items-center gap-6 font-medium @min-[64rem]:flex xl:gap-9 xl:text-lg">
          {navLinks.map(({ label, href }) => (
            <li key={href}>
              <Link href={resolveHref(href)} className="inline-flex min-h-11 items-center hover:text-primary">
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mr-4 ml-6 hidden items-center gap-6 before:h-6 before:w-px before:bg-muted-foreground @min-[64rem]:flex xl:ml-10 xl:gap-8">
          <ResumeMenu />
        </div>
        <ThemeToggle />
        <button
          ref={menuButton}
          type="button"
          className="grid size-[44px] shrink-0 place-items-center rounded-full hover:bg-secondary @min-[64rem]:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls={mobileOpen ? "mobile-navigation" : undefined}
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>
        {mobileOpen && (
          <div id="mobile-navigation" className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b bg-background pb-5 shadow-md @min-[64rem]:hidden">
            <div className="page-width">
              {mobileLinks.map(({ label, href }) => (
                <Link
                  key={href}
                  href={resolveHref(href)}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-11 items-center font-medium hover:text-primary"
                >
                  {label}
                </Link>
              ))}
              <div className="mt-3">
                <ResumeMenu
                  onDownload={() => {
                    setMobileOpen(false)
                    menuButton.current?.focus()
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
