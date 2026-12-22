"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EMAIL_ADDRESS } from "@/lib/contact"

export function CopyEmail() {
  const address = useRef<HTMLSpanElement>(null)
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle")
  const copied = status === "copied"

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setStatus("idle"), 2500)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function copyAddress() {
    setStatus("idle")
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS)
      setStatus("copied")
    } catch {
      if (address.current) window.getSelection()?.selectAllChildren(address.current)
      setStatus("manual")
    }
  }

  return (
    <div className="mt-5">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span ref={address} className="reading-text select-all">{EMAIL_ADDRESS}</span>
        <Button type="button" variant="ghost" size="sm" className="min-w-36 text-primary" onClick={copyAddress}>
          {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          {copied ? "Copied!" : "Copy email"}
        </Button>
      </div>
      <p role="status" aria-atomic="true" className={status === "manual" ? "support-text mt-2 text-muted-foreground" : "sr-only"}>
        {copied && "Email address copied!"}
        {status === "manual" && "Couldn’t copy automatically. Select the email address and copy it manually."}
      </p>
    </div>
  )
}
