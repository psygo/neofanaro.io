"use client"

export type GoViewerResizeAxis = {
  // Which screen direction grows the board when dragged that way —
  // e.g. the east handle is `{ dx: 1, dy: 0 }` (dragging right grows
  // it), the north handle is `{ dx: 0, dy: -1 }` (dragging up grows
  // it). A corner sets both.
  dx: -1 | 0 | 1
  dy: -1 | 0 | 1
}

type Handle = {
  axis: GoViewerResizeAxis
  className: string
}

// Invisible hit zones only — the resize cursor on hover is the only
// cue, same as a native <textarea>'s grip without its drawn corner
// mark. Edges are full-length strips (minus a corner carve-out at
// each end), not a single point in the middle, so the cursor changes
// anywhere along an edge — the 10px-square corner zones are inset by
// exactly 10px, so the two tile together with no gap and no overlap.
const handles: Handle[] = [
  {
    axis: { dx: 0, dy: -1 },
    className:
      "-top-[5px] left-2.5 right-2.5 h-[10px] cursor-ns-resize",
  },
  {
    axis: { dx: 0, dy: 1 },
    className:
      "-bottom-[5px] left-2.5 right-2.5 h-[10px] cursor-ns-resize",
  },
  {
    axis: { dx: -1, dy: 0 },
    className:
      "-left-[5px] top-2.5 bottom-2.5 w-[10px] cursor-ew-resize",
  },
  {
    axis: { dx: 1, dy: 0 },
    className:
      "-right-[5px] top-2.5 bottom-2.5 w-[10px] cursor-ew-resize",
  },
  {
    axis: { dx: -1, dy: -1 },
    className:
      "top-0 left-0 size-5 -translate-x-1/2 -translate-y-1/2 cursor-nwse-resize",
  },
  {
    axis: { dx: 1, dy: -1 },
    className:
      "top-0 right-0 size-5 translate-x-1/2 -translate-y-1/2 cursor-nesw-resize",
  },
  {
    axis: { dx: -1, dy: 1 },
    className:
      "bottom-0 left-0 size-5 -translate-x-1/2 translate-y-1/2 cursor-nesw-resize",
  },
  {
    axis: { dx: 1, dy: 1 },
    className:
      "bottom-0 right-0 size-5 translate-x-1/2 translate-y-1/2 cursor-nwse-resize",
  },
]

export type GoViewerResizeHandlesProps = {
  onDragStart: (
    axis: GoViewerResizeAxis,
    e: React.MouseEvent,
  ) => void
}

export function GoViewerResizeHandles({
  onDragStart,
}: GoViewerResizeHandlesProps) {
  return (
    <>
      {handles.map(({ axis, className }, i) => (
        <div
          key={i}
          onMouseDown={(e) => onDragStart(axis, e)}
          className={`not-prose absolute z-10 touch-none ${className}`}
        />
      ))}
    </>
  )
}
