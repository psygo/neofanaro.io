import type { CSSProperties } from "react"

// The Glassy theme's background: a faint goban grid,
// three slowly drifting color orbs and, on wide screens, a slow
// game of stones being placed in the margins. Fixed behind the
// page and hidden outside the glass site theme, so it costs
// nothing elsewhere.

const GRID = 56
const STONE = 44

const blackStone =
  "radial-gradient(circle at 35% 30%,#5b6170 0%,#1a1d24 45%,#05060a 100%)"
const whiteStone =
  "radial-gradient(circle at 35% 30%,#ffffff 0%,#eef0f4 45%,#b9bfca 100%)"

// [column, row] on the background grid. Columns 1–2 sit in the
// left margin; negative columns count back from the right edge.
const moves: [number, number][] = [
  [2, 3],
  [1, 5],
  [-2, 2],
  [-1, 4],
  [2, 9],
  [-2, 8],
  [-1, 11],
  [1, 14],
  [2, 6],
  [-2, 13],
  [-1, 6],
  [1, 11],
]

function stoneStyle(
  [column, row]: [number, number],
  i: number,
): CSSProperties {
  const isWhite = i % 2 === 1
  const offset = column * GRID - STONE / 2
  return {
    top: row * GRID - STONE / 2,
    ...(column > 0
      ? { left: offset }
      : {
          // Snap to the same grid lines as the background, which
          // starts at the left edge.
          left: `calc(round(down, 100vw, ${GRID}px) + ${offset}px)`,
        }),
    width: STONE,
    height: STONE,
    background: isWhite ? whiteStone : blackStone,
    boxShadow: isWhite
      ? "0 6px 14px rgba(0,0,0,.35)"
      : "0 6px 14px rgba(0,0,0,.45), inset 0 0 0 1px rgba(255,255,255,.12)",
    animation: `glass-play 24s linear ${i * 1.3}s infinite both`,
  }
}

export function GlassBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="glass:block pointer-events-none fixed inset-x-0 top-0 -z-10 hidden h-lvh overflow-hidden"
      style={{ backgroundColor: "var(--glass-bg)" }}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(var(--glass-grid) 1px,transparent 1px),linear-gradient(90deg,var(--glass-grid) 1px,transparent 1px)",
          backgroundSize: `${GRID}px ${GRID}px`,
        }}
      />
      <div
        className="glass-motion absolute rounded-full"
        style={{
          width: 720,
          height: 720,
          left: -180,
          top: -160,
          background: "var(--glass-accent)",
          opacity: "var(--glass-orb-1)",
          filter: "blur(140px)",
          animation:
            "glass-drift-1 26s ease-in-out infinite alternate",
        }}
      />
      <div
        className="glass-motion absolute rounded-full"
        style={{
          width: 640,
          height: 640,
          right: -160,
          top: "40%",
          background: "#0ea5e9",
          opacity: "var(--glass-orb-2)",
          filter: "blur(140px)",
          animation:
            "glass-drift-2 32s ease-in-out infinite alternate",
        }}
      />
      <div
        className="glass-motion absolute rounded-full"
        style={{
          width: 560,
          height: 560,
          left: "30%",
          top: "75%",
          background: "#a855f7",
          opacity: "var(--glass-orb-2)",
          filter: "blur(150px)",
          animation:
            "glass-drift-3 38s ease-in-out infinite alternate",
        }}
      />
      <div
        className="absolute inset-0 hidden xl:block"
        style={{ opacity: "var(--glass-stones)" }}
      >
        {moves.map((move, i) => (
          <div
            key={i}
            className="glass-motion absolute rounded-full"
            style={stoneStyle(move, i)}
          />
        ))}
      </div>
    </div>
  )
}
