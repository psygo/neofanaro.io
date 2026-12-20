"use client"

import { useEffect, useState } from "react"

const CHARACTER_INTERVAL_MS = 70

// The full text is laid out invisibly underneath so the block
// never changes height while it types.
export function TypewriterText({
  text,
  startDelay = 0,
  className,
  onDone,
}: {
  text: string
  startDelay?: number
  className?: string
  onDone?: () => void
}) {
  const [progress, setProgress] = useState({
    text,
    count: 0,
  })
  const count = progress.text === text ? progress.count : 0

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined
    const start = setTimeout(() => {
      interval = setInterval(() => {
        setProgress((prev) => {
          const next =
            prev.text === text ? prev.count + 1 : 1
          if (next >= text.length) clearInterval(interval)
          return { text, count: next }
        })
      }, CHARACTER_INTERVAL_MS)
    }, startDelay)
    return () => {
      clearTimeout(start)
      clearInterval(interval)
    }
  }, [text, startDelay])

  const typing = count < text.length

  useEffect(() => {
    if (!typing) onDone?.()
  }, [typing, onDone])

  return (
    <p
      className={`grid ${className ?? ""}`}
      aria-label={text}
    >
      <span
        aria-hidden="true"
        className="invisible col-start-1 row-start-1"
      >
        {text}
      </span>
      <span
        aria-hidden="true"
        className="col-start-1 row-start-1"
      >
        {text.slice(0, count)}
        {typing && (
          <span className="ml-0.5 inline-block h-[1em] w-0.5 translate-y-[.15em] animate-pulse bg-current" />
        )}
      </span>
    </p>
  )
}
