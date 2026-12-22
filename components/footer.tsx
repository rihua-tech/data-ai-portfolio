import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border py-7">
      <div className="page-width flex flex-col items-center justify-between gap-3 md:flex-row">
        <p className="text-sm font-[450] lg:text-[0.9375rem] text-muted-foreground">
          {"\u00A9 2026 Rihua Van Steenburgh"}
        </p>
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 text-[0.9375rem] font-medium">
          <Link href="/#skills" className="py-3 hover:text-primary">Skills</Link>
          <Link href="/#contact" className="py-3 hover:text-primary">Contact</Link>
        </nav>
        <p className="text-sm font-[450] lg:text-[0.9375rem] text-muted-foreground">
          Built with Next.js & Tailwind
        </p>
      </div>
    </footer>
  )
}
