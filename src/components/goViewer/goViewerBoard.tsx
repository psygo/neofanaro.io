"use client"

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react"
import { preload } from "react-dom"

import { useTheme } from "next-themes"

import { useIsClient } from "@hooks"

import { BoardRegion } from "./goRules"
import {
  sgfCircleGlyph,
  sgfSquareGlyph,
  sgfTriangleGlyph,
} from "./goSgf"
import { useGoViewer } from "./goViewerContext"
import { useGoViewerPreferences } from "./goViewerPreferencesContext"
import {
  defaultBlackStoneColor,
  defaultWhiteStoneBorderColor,
  defaultWhiteStoneColor,
  kifubaraBlackStoneId,
  kifubaraWhiteStoneId,
  goViewerKayaTheme,
  resolveGoViewerTheme,
} from "./goViewerTheme"
import {
  GoViewerResizeHandles,
  type GoViewerResizeAxis,
} from "./goViewerResizeHandles"

const defaultCellSize = 32
const defaultPadding = 20
const defaultCoordinatePadding = 16
const defaultBackgroundColor = "#dcb35c"
const defaultGridColor = "#4a3319"
// Standard Go column lettering skips "I" (too easily confused with
// "1"/"J" historically) — A..H, then J..
const columnLetters = "ABCDEFGHJKLMNOPQRSTUVWXYZ"

// Bounds for the manual resize handles below — loose enough to
// shrink a diagram down to barely-legible or blow it up past any
// article's own column width, since the handles are themselves
// bounded by how far a reader will actually bother dragging.
const minResizePx = 100
const maxResizePx = 1200

function hoshiPoints(
  size: number,
): { row: number; col: number }[] {
  if (size === 19) {
    const lines = [3, 9, 15]
    return lines.flatMap((row) =>
      lines.map((col) => ({ row, col })),
    )
  }
  if (size === 13) {
    const lines = [3, 6, 9]
    return lines.flatMap((row) =>
      lines.map((col) => ({ row, col })),
    )
  }
  if (size === 9) {
    return [
      { row: 2, col: 2 },
      { row: 2, col: 6 },
      { row: 6, col: 2 },
      { row: 6, col: 6 },
      { row: 4, col: 4 },
    ]
  }
  return []
}

// `dominant-baseline: central` alone doesn't land in the same place
// across fonts/browsers/OSes (it centers on the font's own vertical
// metrics, not the rendered glyph's ink) — a fixed `dy` fudge factor
// tuned against one browser looks off in another. This instead
// measures the actual rendered glyph after paint and nudges it by
// exactly the gap between its true ink center and the target `y`, so
// it's correct regardless of which font ends up rendering it.
function KifubaraStoneGradients() {
  return (
    <defs>
      <radialGradient
        id={kifubaraBlackStoneId}
        cx="38%"
        cy="32%"
        r="75%"
      >
        <stop offset="0%" stopColor="#55504a" />
        <stop offset="100%" stopColor="#17130f" />
      </radialGradient>
      <radialGradient
        id={kifubaraWhiteStoneId}
        cx="38%"
        cy="32%"
        r="80%"
      >
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="100%" stopColor="#e4ddcc" />
      </radialGradient>
    </defs>
  )
}

function CenteredText({
  x,
  y,
  fontFamily,
  fontSize,
  fontWeight,
  fill,
  children,
}: {
  x: number
  y: number
  fontFamily?: string
  fontSize: number
  fontWeight?: string
  fill: string
  children: string | number
}) {
  const ref = useRef<SVGTextElement>(null)
  const [dy, setDy] = useState(0)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    el.setAttribute("dy", "0")
    const box = el.getBBox()
    const inkCenter = box.y + box.height / 2
    el.setAttribute("dy", `${y - inkCenter}`)
    setDy(y - inkCenter)
  }, [children, fontFamily, fontSize, fontWeight, x, y])

  return (
    <text
      ref={ref}
      x={x}
      y={y}
      dy={dy}
      textAnchor="middle"
      fontFamily={fontFamily}
      fontSize={fontSize}
      fontWeight={fontWeight}
      fill={fill}
    >
      {children}
    </text>
  )
}

// A number/label two or more digits wide reads as visually larger
// than a single digit at the same font size (it fills more of the
// available width), so it gets a size reduction to keep it
// comfortably inside its stone or backing gap — a further step down
// once it hits 3 digits (100+), which would otherwise overflow.
function shrinkForMultiDigit(
  fontSize: number,
  text: string | number,
): number {
  const length = String(text).length
  if (length > 2) return fontSize * 0.7
  if (length > 1) return fontSize * 0.88
  return fontSize
}

// SGF's TR/SQ/CR point marks (see goSgf.ts, which folds them into
// SgfLabel using these glyphs as the label text) — an outline shape
// instead of a rendered glyph, matching the reference SVG diagrams'
// own marks. All three are sized against the same circumradius `R`
// (the `radius` prop) so they read as a matched set: the triangle's
// and square's vertices sit on that circle, and the circle mark uses
// it directly as its own radius.
const markShapes: Record<
  string,
  "triangle" | "square" | "circle"
> = {
  [sgfTriangleGlyph]: "triangle",
  [sgfSquareGlyph]: "square",
  [sgfCircleGlyph]: "circle",
}

function PointMark({
  x,
  y,
  radius,
  stroke,
  shape,
  centerInBackdrop = false,
}: {
  x: number
  y: number
  radius: number
  stroke: string
  shape: "triangle" | "square" | "circle"
  // A triangle's own centroid sits below its circumcenter (the
  // apex reaches the full radius above center, the base only half
  // that below it) — drawn at `y` as-is, it reads off-center inside
  // a symmetric backdrop (its own gap in the grid, or the space
  // reserved on a stone), sitting closer to the top than the
  // bottom. This nudges it down by a quarter of its own radius,
  // exactly enough to equalize the gap above the apex and below the
  // base against a backdrop centered on `y`. Only meaningful for
  // the triangle shape; ignored otherwise.
  centerInBackdrop?: boolean
}) {
  const strokeWidth = radius * 0.27

  if (shape === "circle")
    return (
      <circle
        cx={x}
        cy={y}
        r={radius}
        fill="none"
        stroke={stroke}
        strokeWidth={strokeWidth}
      />
    )

  if (shape === "square") {
    const squareRadius = radius * 0.85
    const half = squareRadius * Math.SQRT1_2
    return (
      <rect
        x={x - half}
        y={y - half}
        width={half * 2}
        height={half * 2}
        fill="none"
        stroke={stroke}
        strokeWidth={squareRadius * 0.27}
      />
    )
  }

  // A touch smaller than the square/circle marks' own radius — an
  // equilateral triangle drawn at the exact same circumradius reads
  // visually larger than either of them, since its vertices are the
  // only points that reach that radius (most of its area sits well
  // inside it), unlike a circle (uniformly at the radius) or a
  // square (whose flatter sides make it read closer to its true
  // size).
  const triangleRadius = radius * 0.82
  const triangleStrokeWidth = triangleRadius * 0.27
  const triangleY = centerInBackdrop
    ? y + triangleRadius * 0.25
    : y
  const points = [-90, 30, 150]
    .map((deg) => {
      const rad = (deg * Math.PI) / 180
      return `${x + triangleRadius * Math.cos(rad)},${triangleY + triangleRadius * Math.sin(rad)}`
    })
    .join(" ")
  return (
    <polygon
      points={points}
      fill="none"
      stroke={stroke}
      strokeWidth={triangleStrokeWidth}
      strokeLinejoin="miter"
      strokeMiterlimit={10}
    />
  )
}

export type GoViewerBoardProps = {
  // Only meaningful when the shared <GoViewer> was given an `sgf`:
  // whether this board initially shows the setup position with no
  // moves applied ("start", the default — right for a game record
  // meant to be stepped through) or the final position with every
  // move applied ("end" — right for displaying a finished position/
  // problem solution, especially when no <GoViewerControls> is
  // rendered to step forward with). Lives here rather than on
  // <GoViewer> since it's about how *this* board displays the shared
  // game state, not the state itself — a second <GoViewerBoard> on
  // the same <GoViewer> could reasonably want to open on a different
  // position (e.g. a before/after pair).
  startAt?: "start" | "end"
  region?: BoardRegion
  cellSize?: number
  // Rendered pixel size — `size` is shorthand for both `width` and
  // `height` (a square render); either can still override it
  // individually for a non-square render. None of these change the
  // board's own intrinsic geometry (that's `cellSize`/`padding`) —
  // they just scale the final SVG output, the same way an <img>'s
  // width/height would. `width` here defaults to the shared
  // <GoViewer width={...}> (the main way of sizing a diagram — see
  // its own doc); when neither that nor any of these is set, a
  // partial/cropped board (`region`) falls back to 300, since it
  // doesn't otherwise have a sensible intrinsic width to fill its
  // container with — a full board stays fluid (fills its container)
  // unless given a size some other way.
  size?: number
  width?: number
  height?: number
  // Outer padding around the grid, and — only relevant with
  // `showCoordinates` — the extra gap between the grid's edge and
  // the coordinate labels outside it.
  padding?: number
  coordinatePadding?: number
  showCoordinates?: boolean
  interactive?: boolean
  blackStoneImage?: string
  whiteStoneImage?: string
  blackStoneColor?: string
  whiteStoneColor?: string
  // Stone outlines: white stones default to a dark outline (so they
  // read against a light board); black stones default to none. Set
  // either to give stones a visible border — e.g. on a dark board
  // theme, a light grey border keeps black stones from blending into
  // the background, and a slightly darker-than-white grey border
  // keeps white stones from blowing out.
  blackStoneBorderColor?: string
  whiteStoneBorderColor?: string
  // When two stones (either color) sit on adjacent intersections,
  // the grid-line segment directly between them is skipped, so they
  // read as touching rather than having a hairline gap between their
  // edges. On by default; set false to always draw full grid lines.
  hideLinesBetweenStones?: boolean
  backgroundImage?: string
  backgroundColor?: string
  gridColor?: string
  // Font for move numbers and SGF/static labels. Defaults to the
  // browser's sans-serif stack; pass `goViewerLatexFont` (exported
  // from this module) to match the site's LaTeX-styled SVG diagrams.
  fontFamily?: string
  // Defaults to the shared <GoViewer>'s own `showMoveNumbers` state
  // (toggled from <GoViewerControls>, true until switched off).
  // `true` here is the same as leaving it unset — it still follows
  // that toggle. Only `false` pins a board's numbers off regardless
  // of the toggle (e.g. a diagram meant to stay unnumbered even if
  // the reader switches numbers on elsewhere on the same board).
  showMoveNumbers?: boolean
  // With `showMoveNumbers`, only numbers this move or later are
  // drawn — earlier ones render as plain, unlabeled stones. Useful
  // for a diagram continuing a sequence whose opening moves were
  // already numbered in an earlier diagram and don't need repeating.
  fromNumber?: number
  // Keeps captured stones drawn on the board (in their last color,
  // with their move number if they had one) instead of removing
  // them — the way a book diagram sometimes leaves a doomed stone
  // on the board to emphasize a capture, akin to SGF edit-mode
  // (AE) markup, rather than showing the post-capture position.
  showCapturedStones?: boolean
  className?: string
}

export function GoViewerBoard({
  startAt = "start",
  region,
  cellSize = defaultCellSize,
  size: sizeProp,
  width: widthProp,
  height: heightOverride,
  padding = defaultPadding,
  coordinatePadding = defaultCoordinatePadding,
  showCoordinates = false,
  interactive = true,
  blackStoneImage: blackStoneImageProp,
  whiteStoneImage: whiteStoneImageProp,
  blackStoneColor: blackStoneColorProp,
  whiteStoneColor: whiteStoneColorProp,
  blackStoneBorderColor: blackStoneBorderColorProp,
  whiteStoneBorderColor: whiteStoneBorderColorProp,
  hideLinesBetweenStones = true,
  backgroundImage: backgroundImageProp,
  backgroundColor: backgroundColorProp,
  gridColor: gridColorProp,
  fontFamily: fontFamilyProp,
  showMoveNumbers: showMoveNumbersProp,
  fromNumber = 1,
  showCapturedStones = false,
  className = "",
}: GoViewerBoardProps) {
  // Explicit props always win; otherwise fall back to the signed-in
  // player's board-appearance preferences (resolved against the
  // current light/dark site theme), and only then to this
  // component's own hardcoded defaults.
  const goViewerPreferences = useGoViewerPreferences()
  const { resolvedTheme } = useTheme()
  // `resolvedTheme` is only known client-side (it can depend on
  // localStorage/system preference), so using it during the very
  // first client render would render different style attributes
  // than the server did, producing a hydration mismatch — stay on
  // "light" (matching the server's own always-undefined resolvedTheme)
  // until after mount, then let the real theme take over.
  const isClient = useIsClient()
  const preferenceTheme = resolveGoViewerTheme(
    goViewerPreferences,
    isClient && resolvedTheme === "dark" ? "dark" : "light",
  )
  const blackStoneImage =
    blackStoneImageProp ?? preferenceTheme.blackStoneImage
  const whiteStoneImage =
    whiteStoneImageProp ?? preferenceTheme.whiteStoneImage
  const blackStoneColor =
    blackStoneColorProp ??
    preferenceTheme.blackStoneColor ??
    defaultBlackStoneColor
  const whiteStoneColor =
    whiteStoneColorProp ??
    preferenceTheme.whiteStoneColor ??
    defaultWhiteStoneColor
  const blackStoneBorder =
    blackStoneBorderColorProp ??
    preferenceTheme.blackStoneBorderColor
  const blackStoneFill =
    blackStoneColorProp ?? preferenceTheme.blackStoneFill
  const whiteStoneFill =
    whiteStoneColorProp ?? preferenceTheme.whiteStoneFill
  const whiteStoneBorderColor =
    whiteStoneBorderColorProp ??
    preferenceTheme.whiteStoneBorderColor ??
    defaultWhiteStoneBorderColor
  const backgroundImage =
    backgroundImageProp ?? preferenceTheme.backgroundImage
  // Fetching a board's (potentially large, photographic) background
  // image only starts once its CSS is applied post-hydration, unlike
  // an <img>, which the browser's preload scanner picks up straight
  // from the raw HTML — this resource hint closes that gap. When the
  // background preference is "auto" (the default), the eventual
  // image can't be known for certain during the light-mode-assumed
  // first render (see the `isClient` guard above) — Kaya is what
  // "auto" resolves to in dark mode, so it's preloaded speculatively
  // too in that case; an unused preload just goes unused, but a
  // missing one means a visible pop-in once dark mode is confirmed.
  if (backgroundImage)
    preload(backgroundImage, { as: "image" })
  if (goViewerPreferences.background === "auto")
    preload(goViewerKayaTheme.backgroundImage, {
      as: "image",
    })
  const backgroundColor =
    backgroundColorProp ??
    preferenceTheme.backgroundColor ??
    defaultBackgroundColor
  const gridColor =
    gridColorProp ??
    preferenceTheme.gridColor ??
    defaultGridColor
  const fontFamily =
    fontFamilyProp ?? preferenceTheme.fontFamily

  const {
    board,
    boardSize,
    toMove,
    lastMove,
    koPoint,
    moveNumberAt,
    capturedStones,
    labels,
    moveNumber: viewIndex,
    showMoveNumbers: contextShowMoveNumbers,
    width: contextWidth,
    placeStone,
    applyStartAt,
    loadId,
  } = useGoViewer()

  // A manual drag always overrides whatever width/height/size this
  // board would otherwise resolve to below — set once a resize
  // handle is used, and from then on the source of truth for this
  // board's rendered size.
  const [userSize, setUserSize] = useState<{
    width: number
    height: number
  } | null>(null)

  // An explicit `width`/`height`/`size` on the board itself always
  // wins; otherwise falls back to the shared <GoViewer width={...}>
  // (see its own doc) — same aspect-preserving behavior as if that
  // number had been passed here directly, so a partial/cropped
  // board's own `size` default (below) only kicks in when neither is
  // set.
  const widthOverride = widthProp ?? contextWidth

  // Only this fully-defaulted case (a partial/cropped board with no
  // size given anywhere) gets a *responsive* cap — 350px on a small
  // viewport, 400px above that (the `max-w-[...] sm:max-w-[...]`
  // classes below) — rather than the single fixed pixel value an
  // explicit `size`/`width`/`height`/<GoViewer width={...}> always
  // resolves to.
  const usesDefaultPartialWidth =
    region !== undefined &&
    sizeProp === undefined &&
    widthOverride === undefined &&
    heightOverride === undefined &&
    userSize === null
  const size = sizeProp ?? (region ? 400 : undefined)

  // `true` is the same as the unset default, so it still follows the
  // shared toggle (<GoViewerControls>'s "#" button) — only an
  // explicit `false` counts as a genuine pin, overriding the toggle
  // to keep a board's numbers off regardless of what the reader does
  // elsewhere on the same diagram.
  const showMoveNumbers =
    showMoveNumbersProp === false
      ? false
      : contextShowMoveNumbers

  // Re-applied whenever a fresh board is loaded (`loadId`), not just
  // on mount, so a parent swapping which SGF is shown (or a dev Fast
  // Refresh correcting this prop) still opens on the right position.
  useLayoutEffect(() => {
    applyStartAt(startAt)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startAt, loadId])

  const [hoveredPoint, setHoveredPoint] = useState<{
    row: number
    col: number
  } | null>(null)

  const svgRef = useRef<SVGSVGElement>(null)
  const resizeDrag = useRef<{
    startX: number
    startY: number
    startWidth: number
    startHeight: number
    axis: GoViewerResizeAxis
  } | null>(null)

  useEffect(() => {
    function onMouseMove(e: MouseEvent) {
      const drag = resizeDrag.current
      if (!drag) return
      const deltaX = e.clientX - drag.startX
      const deltaY = e.clientY - drag.startY
      const startAspect = drag.startWidth / drag.startHeight
      const axisCount =
        (drag.axis.dx !== 0 ? 1 : 0) +
        (drag.axis.dy !== 0 ? 1 : 0)
      // Both a vertical and a horizontal drag grow the very same
      // "size" — a Go grid's cells have to stay square, so an edge
      // handle scales both dimensions together rather than letting
      // width/height drift independently (which would stretch the
      // grid into rectangular cells). A vertical delta is converted
      // into its width-equivalent via the aspect ratio so every
      // handle feels equally sensitive to drag distance.
      const widthDelta =
        (drag.axis.dx * deltaX +
          drag.axis.dy * deltaY * startAspect) /
        axisCount
      const newWidth = Math.min(
        maxResizePx,
        Math.max(minResizePx, drag.startWidth + widthDelta),
      )
      setUserSize({
        width: newWidth,
        height: newWidth / startAspect,
      })
    }
    function onMouseUp() {
      resizeDrag.current = null
    }
    document.addEventListener("mousemove", onMouseMove)
    document.addEventListener("mouseup", onMouseUp)
    return () => {
      document.removeEventListener("mousemove", onMouseMove)
      document.removeEventListener("mouseup", onMouseUp)
    }
  }, [])

  function startResize(
    axis: GoViewerResizeAxis,
    e: React.MouseEvent,
  ) {
    e.preventDefault()
    e.stopPropagation()
    const rect = svgRef.current?.getBoundingClientRect()
    if (!rect) return
    resizeDrag.current = {
      startX: e.clientX,
      startY: e.clientY,
      startWidth: rect.width,
      startHeight: rect.height,
      axis,
    }
  }

  const visibleRegion: BoardRegion = region ?? {
    minRow: 0,
    maxRow: boardSize - 1,
    minCol: 0,
    maxCol: boardSize - 1,
  }

  const hasCutLeft = visibleRegion.minCol > 0
  const hasCutRight = visibleRegion.maxCol < boardSize - 1
  const hasCutTop = visibleRegion.minRow > 0
  const hasCutBottom = visibleRegion.maxRow < boardSize - 1

  const rows: number[] = []
  for (
    let row = visibleRegion.minRow;
    row <= visibleRegion.maxRow;
    row++
  )
    rows.push(row)
  const cols: number[] = []
  for (
    let col = visibleRegion.minCol;
    col <= visibleRegion.maxCol;
    col++
  )
    cols.push(col)

  // A cut (non-board-edge) side gets extra room for its grid lines
  // to run half a cell past the last intersection before stopping,
  // so the crop visibly falls *between* two intersections rather
  // than exactly on the last one (see how a real book diagram crops
  // a corner — no decoration, the lines just end mid-cell). That
  // overhang is carved out of the cut side's own margin — not added
  // on top of it — so the empty space past the very end of the grid
  // lines (the overhang's tip on a cut side, the board border on a
  // true edge) is the same `padding` all the way around.
  const cutOverhang = cellSize / 2
  const cutMargin = cutOverhang
  // Coordinates only ever sit on the true bottom/left sides (this
  // board's own crop, not the absolute board edge), so they stack
  // with whatever cut margin those sides already have.
  const coordMarginBottom = showCoordinates
    ? coordinatePadding
    : 0
  const coordMarginLeft = showCoordinates
    ? coordinatePadding
    : 0
  const paddingLeft =
    padding + (hasCutLeft ? cutMargin : 0) + coordMarginLeft
  const paddingRight =
    padding + (hasCutRight ? cutMargin : 0)
  const paddingTop = padding + (hasCutTop ? cutMargin : 0)
  const paddingBottom =
    padding +
    (hasCutBottom ? cutMargin : 0) +
    coordMarginBottom

  const pixelX = (col: number) =>
    paddingLeft + (col - visibleRegion.minCol) * cellSize
  const pixelY = (row: number) =>
    paddingTop + (row - visibleRegion.minRow) * cellSize

  const naturalWidth =
    paddingLeft +
    paddingRight +
    (cols.length - 1) * cellSize
  const naturalHeight =
    paddingTop +
    paddingBottom +
    (rows.length - 1) * cellSize

  // `size`/`width`/`height` always preserve the board's true aspect
  // ratio (which isn't 1:1 for a non-square region, e.g. an 11x9
  // crop) — forcing both dimensions to the same `size` regardless of
  // shape would letterbox the render inside a square box, leaving
  // dead space on whichever side is shorter. `size` instead sets
  // whichever of width/height is naturally larger, and the other is
  // derived from it; a single `width`/`height` override does the
  // same relative to the other natural dimension.
  const aspectRatio = naturalWidth / naturalHeight
  let svgWidth: number
  let svgHeight: number
  if (
    widthOverride !== undefined &&
    heightOverride !== undefined
  ) {
    svgWidth = widthOverride
    svgHeight = heightOverride
  } else if (widthOverride !== undefined) {
    svgWidth = widthOverride
    svgHeight = widthOverride / aspectRatio
  } else if (heightOverride !== undefined) {
    svgHeight = heightOverride
    svgWidth = heightOverride * aspectRatio
  } else if (size !== undefined) {
    if (naturalWidth >= naturalHeight) {
      svgWidth = size
      svgHeight = size / aspectRatio
    } else {
      svgHeight = size
      svgWidth = size * aspectRatio
    }
  } else {
    svgWidth = naturalWidth
    svgHeight = naturalHeight
  }
  // A manual drag always wins over whatever the props above resolved
  // to, the same way dragging a native <img>'s resize handle would
  // override its own width/height attributes.
  if (userSize) {
    svgWidth = userSize.width
    svgHeight = userSize.height
  }
  // With none of `size`/`width`/`height` given, the board stretches
  // to fill its container (an article's own width, typically) rather
  // than capping at its own intrinsic pixel size — the container is
  // what's meant to bound it in that case, same as an <img> with no
  // width/height attributes of its own.
  const hasExplicitSize =
    size !== undefined ||
    widthOverride !== undefined ||
    heightOverride !== undefined ||
    userSize !== null

  const lineLeft =
    pixelX(cols[0]) - (hasCutLeft ? cutOverhang : 0)
  const lineRight =
    pixelX(cols[cols.length - 1]) +
    (hasCutRight ? cutOverhang : 0)
  const lineTop =
    pixelY(rows[0]) - (hasCutTop ? cutOverhang : 0)
  const lineBottom =
    pixelY(rows[rows.length - 1]) +
    (hasCutBottom ? cutOverhang : 0)

  const stoneRadius = cellSize * 0.46

  const capturedStoneAt = new Map(
    capturedStones.map((captured) => [
      `${captured.row},${captured.col}`,
      captured,
    ]),
  )

  function handlePointClick(row: number, col: number) {
    if (!interactive) return
    placeStone(row, col)
  }

  function rowLabel(row: number) {
    return boardSize - row
  }
  function colLabel(col: number) {
    return columnLetters[col] ?? "?"
  }

  // An off-stone label or mark (TR/SQ/CR included) needs the grid
  // genuinely absent under it, not just visually covered — see
  // labelGapRadius below, which trims the line segments approaching
  // this point short rather than painting anything over them. That
  // keeps the "backdrop" transparent by construction: whatever's
  // behind the board (its own background color/image, nothing more)
  // just shows through, correct for every theme without special-
  // casing any of them.
  function hasLabelGap(row: number, col: number) {
    if (board[row][col]) return false
    return labels.some(
      (candidate) =>
        candidate.row === row &&
        candidate.col === col &&
        candidate.moveIndex === viewIndex,
    )
  }
  // The gap trimmed into the grid is deliberately bigger than the
  // off-stone TR/SQ/CR mark drawn inside it (offStoneMarkRadius,
  // below) — a mark sized to exactly fill its own backdrop reads as
  // cramped, touching the grid right at its own edge. Keeping the
  // backdrop a size up gives it breathing room without changing the
  // mark's own drawn size.
  const labelGapRadius = stoneRadius * 0.86
  const offStoneMarkRadius = cellSize * 0.34

  const horizontalSegments = rows.flatMap((row) => {
    const strokeWidth =
      row === 0 || row === boardSize - 1 ? 2.75 : 1
    const segments: {
      key: string
      x1: number
      x2: number
    }[] = []

    if (hasCutLeft) {
      segments.push({
        key: `h-${row}-left`,
        x1: lineLeft,
        x2:
          pixelX(cols[0]) -
          (hasLabelGap(row, cols[0]) ? labelGapRadius : 0),
      })
    }
    for (let i = 0; i < cols.length - 1; i++) {
      const colA = cols[i]
      const colB = cols[i + 1]
      const skip =
        hideLinesBetweenStones &&
        board[row][colA] &&
        board[row][colB]
      if (skip) continue
      segments.push({
        key: `h-${row}-${colA}`,
        x1:
          pixelX(colA) +
          (hasLabelGap(row, colA) ? labelGapRadius : 0),
        x2:
          pixelX(colB) -
          (hasLabelGap(row, colB) ? labelGapRadius : 0),
      })
    }
    if (hasCutRight) {
      segments.push({
        key: `h-${row}-right`,
        x1:
          pixelX(cols[cols.length - 1]) +
          (hasLabelGap(row, cols[cols.length - 1])
            ? labelGapRadius
            : 0),
        x2: lineRight,
      })
    }

    return segments.map((segment) => (
      <line
        key={segment.key}
        x1={segment.x1}
        x2={segment.x2}
        y1={pixelY(row)}
        y2={pixelY(row)}
        stroke={gridColor}
        strokeWidth={strokeWidth}
        strokeLinecap="square"
      />
    ))
  })

  const verticalSegments = cols.flatMap((col) => {
    const strokeWidth =
      col === 0 || col === boardSize - 1 ? 2.75 : 1
    const segments: {
      key: string
      y1: number
      y2: number
    }[] = []

    if (hasCutTop) {
      segments.push({
        key: `v-${col}-top`,
        y1: lineTop,
        y2:
          pixelY(rows[0]) -
          (hasLabelGap(rows[0], col) ? labelGapRadius : 0),
      })
    }
    for (let i = 0; i < rows.length - 1; i++) {
      const rowA = rows[i]
      const rowB = rows[i + 1]
      const skip =
        hideLinesBetweenStones &&
        board[rowA][col] &&
        board[rowB][col]
      if (skip) continue
      segments.push({
        key: `v-${col}-${rowA}`,
        y1:
          pixelY(rowA) +
          (hasLabelGap(rowA, col) ? labelGapRadius : 0),
        y2:
          pixelY(rowB) -
          (hasLabelGap(rowB, col) ? labelGapRadius : 0),
      })
    }
    if (hasCutBottom) {
      segments.push({
        key: `v-${col}-bottom`,
        y1:
          pixelY(rows[rows.length - 1]) +
          (hasLabelGap(rows[rows.length - 1], col)
            ? labelGapRadius
            : 0),
        y2: lineBottom,
      })
    }

    return segments.map((segment) => (
      <line
        key={segment.key}
        x1={pixelX(col)}
        x2={pixelX(col)}
        y1={segment.y1}
        y2={segment.y2}
        stroke={gridColor}
        strokeWidth={strokeWidth}
        strokeLinecap="square"
      />
    ))
  })

  const maxWidthStyle = usesDefaultPartialWidth
    ? undefined
    : hasExplicitSize
      ? `${svgWidth}px`
      : "100%"

  return (
    <div
      className={`relative w-full ${usesDefaultPartialWidth ? "max-w-87.5 sm:max-w-100" : ""}`}
      style={{ maxWidth: maxWidthStyle }}
    >
      <svg
        ref={svgRef}
        role="img"
        aria-label={`Go board, ${boardSize}x${boardSize}`}
        viewBox={`0 0 ${naturalWidth} ${naturalHeight}`}
        width={svgWidth}
        height={svgHeight}
        className={`rounded-sm ${className}`}
        style={{
          backgroundColor,
          backgroundImage: backgroundImage
            ? `url(${backgroundImage})`
            : undefined,
          backgroundSize: "cover",
          // `width`/`height`/`size` set the board's max render size,
          // not a fixed one — same convention as <GoDiagram>'s own
          // `width`/`height` props — so it still shrinks to fit a
          // viewport narrower than that, rather than overflowing or
          // forcing horizontal scroll.
          width: "100%",
          height: "auto",
          display: "block",
        }}
      >
        <KifubaraStoneGradients />
        {horizontalSegments}
        {verticalSegments}

        {hoshiPoints(boardSize)
          .filter(
            (point) =>
              point.row >= visibleRegion.minRow &&
              point.row <= visibleRegion.maxRow &&
              point.col >= visibleRegion.minCol &&
              point.col <= visibleRegion.maxCol &&
              !hasLabelGap(point.row, point.col),
          )
          .map((point) => (
            <circle
              key={`hoshi-${point.row}-${point.col}`}
              cx={pixelX(point.col)}
              cy={pixelY(point.row)}
              r={cellSize * 0.09}
              fill={gridColor}
            />
          ))}

        {showCoordinates &&
          cols.map((col) => (
            <CenteredText
              key={`coord-col-${col}`}
              x={pixelX(col)}
              y={lineBottom + coordinatePadding}
              fontFamily={fontFamily}
              fontSize={cellSize * 0.56}
              fill={gridColor}
            >
              {colLabel(col)}
            </CenteredText>
          ))}
        {showCoordinates &&
          rows.map((row) => (
            <CenteredText
              key={`coord-row-${row}`}
              x={lineLeft - coordinatePadding}
              y={pixelY(row)}
              fontFamily={fontFamily}
              fontSize={cellSize * 0.56}
              fill={gridColor}
            >
              {rowLabel(row)}
            </CenteredText>
          ))}

        {rows.map((row) =>
          cols.map((col) => {
            const stone = board[row][col]
            const isLastMove =
              lastMove?.row === row && lastMove?.col === col
            const isKoPoint =
              koPoint?.row === row && koPoint?.col === col
            const moveNumber = moveNumberAt[`${row},${col}`]
            const captured = showCapturedStones
              ? capturedStoneAt.get(`${row},${col}`)
              : undefined
            const displayStone =
              stone ?? captured?.color ?? null
            const displayMoveNumber =
              moveNumber ?? captured?.moveNumber
            const label = labels.find(
              (candidate) =>
                candidate.row === row &&
                candidate.col === col &&
                candidate.moveIndex === viewIndex,
            )

            return (
              <g key={`point-${row}-${col}`}>
                {displayStone === "B" &&
                  (blackStoneImage ? (
                    <image
                      href={blackStoneImage}
                      x={pixelX(col) - stoneRadius}
                      y={pixelY(row) - stoneRadius}
                      width={stoneRadius * 2}
                      height={stoneRadius * 2}
                    />
                  ) : (
                    <circle
                      cx={pixelX(col)}
                      cy={pixelY(row)}
                      r={stoneRadius}
                      fill={
                        blackStoneFill ?? blackStoneColor
                      }
                      stroke={blackStoneBorder}
                      strokeWidth={blackStoneBorder ? 1 : 0}
                    />
                  ))}
                {displayStone === "W" &&
                  (whiteStoneImage ? (
                    <image
                      href={whiteStoneImage}
                      x={pixelX(col) - stoneRadius}
                      y={pixelY(row) - stoneRadius}
                      width={stoneRadius * 2}
                      height={stoneRadius * 2}
                    />
                  ) : (
                    <circle
                      cx={pixelX(col)}
                      cy={pixelY(row)}
                      r={stoneRadius}
                      fill={
                        whiteStoneFill ?? whiteStoneColor
                      }
                      stroke={whiteStoneBorderColor}
                      strokeWidth={
                        whiteStoneBorderColor ? 1 : 0
                      }
                    />
                  ))}
                {displayStone && label ? (
                  markShapes[label.text] ? (
                    <PointMark
                      x={pixelX(col)}
                      y={pixelY(row)}
                      radius={stoneRadius * 0.66}
                      stroke={
                        displayStone === "B"
                          ? whiteStoneColor
                          : blackStoneColor
                      }
                      shape={markShapes[label.text]}
                    />
                  ) : (
                    <CenteredText
                      x={pixelX(col)}
                      y={pixelY(row)}
                      fontFamily={fontFamily}
                      fontSize={shrinkForMultiDigit(
                        stoneRadius * 1.15,
                        label.text,
                      )}
                      fontWeight="bold"
                      fill={
                        displayStone === "B"
                          ? whiteStoneColor
                          : blackStoneColor
                      }
                    >
                      {label.text}
                    </CenteredText>
                  )
                ) : showMoveNumbers &&
                  displayStone &&
                  displayMoveNumber &&
                  displayMoveNumber >= fromNumber ? (
                  <CenteredText
                    x={pixelX(col)}
                    y={pixelY(row)}
                    fontFamily={fontFamily}
                    fontSize={shrinkForMultiDigit(
                      stoneRadius * 1.15,
                      displayMoveNumber,
                    )}
                    fontWeight="bold"
                    fill={
                      displayStone === "B"
                        ? whiteStoneColor
                        : blackStoneColor
                    }
                  >
                    {displayMoveNumber}
                  </CenteredText>
                ) : (
                  isLastMove && (
                    <circle
                      cx={pixelX(col)}
                      cy={pixelY(row)}
                      r={stoneRadius * 0.35}
                      fill="none"
                      stroke={
                        stone === "B"
                          ? whiteStoneColor
                          : blackStoneColor
                      }
                      strokeWidth={1.75}
                    />
                  )
                )}
                {isKoPoint && !displayStone && (
                  <circle
                    cx={pixelX(col)}
                    cy={pixelY(row)}
                    r={stoneRadius * 0.25}
                    fill={gridColor}
                    opacity={0.5}
                  />
                )}
                {label &&
                  !displayStone &&
                  (markShapes[label.text] ? (
                    <PointMark
                      x={pixelX(col)}
                      y={pixelY(row)}
                      radius={offStoneMarkRadius}
                      stroke={blackStoneColor}
                      shape={markShapes[label.text]}
                      centerInBackdrop
                    />
                  ) : (
                    <CenteredText
                      x={pixelX(col)}
                      y={pixelY(row)}
                      fontFamily={fontFamily}
                      fontSize={shrinkForMultiDigit(
                        cellSize * 0.56,
                        label.text,
                      )}
                      fontWeight="bold"
                      fill={blackStoneColor}
                    >
                      {label.text}
                    </CenteredText>
                  ))}
                {interactive &&
                  !stone &&
                  hoveredPoint?.row === row &&
                  hoveredPoint?.col === col && (
                    <circle
                      cx={pixelX(col)}
                      cy={pixelY(row)}
                      r={stoneRadius}
                      fill={
                        toMove === "B"
                          ? blackStoneColor
                          : whiteStoneColor
                      }
                      opacity={0.35}
                      pointerEvents="none"
                    />
                  )}
                {interactive && (
                  <rect
                    x={pixelX(col) - cellSize / 2}
                    y={pixelY(row) - cellSize / 2}
                    width={cellSize}
                    height={cellSize}
                    fill="transparent"
                    className="cursor-pointer"
                    onClick={() =>
                      handlePointClick(row, col)
                    }
                    onMouseEnter={() =>
                      setHoveredPoint({ row, col })
                    }
                    onMouseLeave={() =>
                      setHoveredPoint((current) =>
                        current?.row === row &&
                        current?.col === col
                          ? null
                          : current,
                      )
                    }
                  />
                )}
              </g>
            )
          }),
        )}
      </svg>
      <GoViewerResizeHandles onDragStart={startResize} />
    </div>
  )
}
