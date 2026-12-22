"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { Pause, Play } from "lucide-react"

export function HeroVisual({ children }: { children: ReactNode }) {
  const visual = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = visual.current
    if (!element) return

    let inView = false
    const syncVisibility = () => setVisible(inView && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      syncVisibility()
    })
    observer.observe(element)
    document.addEventListener("visibilitychange", syncVisibility)
    return () => {
      observer.disconnect()
      document.removeEventListener("visibilitychange", syncVisibility)
    }
  }, [])

  const label = paused ? "Resume hero animation" : "Pause hero animation"

  return (
    <div ref={visual} className="hero-visual" data-running={visible && !paused}>
      {children}
      <button
        type="button"
        className="absolute right-1.5 bottom-1.5 hidden size-11 place-items-center rounded-full border border-input bg-card text-muted-foreground hover:border-primary hover:text-primary md:motion-safe:grid"
        aria-label={label}
        title={label}
        onClick={() => setPaused((value) => !value)}
      >
        {paused ? <Play aria-hidden="true" size={16} /> : <Pause aria-hidden="true" size={16} />}
      </button>
    </div>
  )
}
