"use client"

import { useEffect, useRef } from "react"

export type ArticleWidthSliderProps = {
  maxWidth: number
  limit: number
  className?: string
  iconSize?: number
  setMaxWidth: (w: number) => void
  setIsDragging?: (v: boolean) => void
}

export function ArticleWidthSlider({
  maxWidth,
  limit,
  className = "not-prose hidden shrink-0 cursor-ew-resize rounded p-1 text-gray-400 select-none hover:bg-gray-100 hover:text-gray-600 active:bg-gray-200 sm:block",
  iconSize = 26,
  setMaxWidth,
  setIsDragging,
}: ArticleWidthSliderProps) {
  const dragState = useRef<{
    startX: number
    startWidth: number
  } | null>(null)

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (!dragState.current) return
      const delta =
        (e.clientX - dragState.current.startX) / 8
      setMaxWidth(
        Math.min(
          limit,
          Math.max(
            20,
            dragState.current.startWidth + delta,
          ),
        ),
      )
    }
    const onMouseUp = () => {
      if (dragState.current) setIsDragging?.(false)
      dragState.current = null
    }
    document.addEventListener("mousemove", onMouseMove)
    document.addEventListener("mouseup", onMouseUp)
    return () => {
      document.removeEventListener("mousemove", onMouseMove)
      document.removeEventListener("mouseup", onMouseUp)
    }
  }, [limit, setMaxWidth, setIsDragging])

  return (
    <button
      onMouseDown={(e) => {
        e.preventDefault()
        dragState.current = {
          startX: e.clientX,
          startWidth: maxWidth,
        }
        setIsDragging?.(true)
      }}
      className={className}
      title="Drag to resize"
    >
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M8 7l-5 5 5 5" />
        <path d="M16 7l5 5-5 5" />
      </svg>
    </button>
  )
}
