"use client"

import {
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
} from "react"

const MIN_WIDTH_PX = 160

type ResizableMediaProps = {
  defaultWidth: number
  className?: string
  style?: CSSProperties
  children: ReactNode
}

// Caps `children` at `defaultWidth` and lets readers drag it wider
// or narrower from its right edge, growing symmetrically around
// the center and never past the column it sits in.
export function ResizableMedia({
  defaultWidth,
  className = "",
  style,
  children,
}: ResizableMediaProps) {
  const [width, setWidth] = useState(defaultWidth)
  const ref = useRef<HTMLDivElement>(null)
  const drag = useRef<{
    startX: number
    startWidth: number
  } | null>(null)

  function onPointerMove(e: PointerEvent) {
    if (!drag.current) return
    const columnWidth =
      ref.current?.parentElement?.clientWidth ?? Infinity
    const next =
      drag.current.startWidth +
      2 * (e.clientX - drag.current.startX)
    setWidth(
      Math.min(columnWidth, Math.max(MIN_WIDTH_PX, next)),
    )
  }

  return (
    <div
      ref={ref}
      className={`group relative w-full ${className}`}
      style={{ ...style, maxWidth: width }}
    >
      {children}
      <button
        type="button"
        aria-label="Resize"
        title="Drag to resize"
        onPointerDown={(e) => {
          e.preventDefault()
          e.currentTarget.setPointerCapture(e.pointerId)
          drag.current = {
            startX: e.clientX,
            startWidth: ref.current?.offsetWidth ?? width,
          }
        }}
        onPointerMove={onPointerMove}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
        onDoubleClick={() => setWidth(defaultWidth)}
        className="not-prose pointer-fine:flex absolute inset-y-0 right-0 hidden w-4 cursor-ew-resize touch-none items-center justify-center"
      >
        <span className="h-12 w-1.5 rounded-full bg-slate-900/40 opacity-0 transition-opacity group-hover:opacity-100 dark:bg-white/50" />
      </button>
    </div>
  )
}
