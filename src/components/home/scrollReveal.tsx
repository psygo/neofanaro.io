"use client"

import { useEffect, useRef, useState } from "react"

import type { WithReactChildren } from "@types"

import { useSiteTheme } from "../common/siteThemeProvider"

export function ScrollReveal({
  children,
}: WithReactChildren) {
  const ref = useRef<HTMLDivElement>(null)
  const { siteTheme } = useSiteTheme()
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node || siteTheme !== "glass") return

    const revealIfReached = () => {
      if (
        node.getBoundingClientRect().top >
        window.innerHeight * 0.88
      )
        return
      setRevealed(true)
      cleanup()
    }
    const cleanup = () =>
      window.removeEventListener("scroll", revealIfReached)

    window.addEventListener("scroll", revealIfReached, {
      passive: true,
    })
    revealIfReached()

    return cleanup
  }, [siteTheme])

  return (
    <div
      ref={ref}
      className={`scroll-reveal ${revealed ? "scroll-reveal-in" : ""}`}
    >
      {children}
    </div>
  )
}
