"use client"

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react"

import Image from "next/image"

import { useLang } from "@hooks/useLang"

import {
  defaultBlackStoneColor,
  defaultWhiteStoneBorderColor,
  defaultWhiteStoneColor,
  goViewerKayaTheme,
} from "../goViewer/goViewerTheme"

type Pointer = { x: number; y: number; hover: boolean }

const SHEEN_PERIOD = 520

// A repeating band (rather than a tiled image) so the loop has no seam.
function sheenGradient(offset: number) {
  const at = (fraction: number) =>
    `${offset + fraction * SHEEN_PERIOD}px`
  return `repeating-linear-gradient(115deg,transparent ${at(0)},#ff7eb3 ${at(0.2)},#ffd36e ${at(0.3)},#7afcff ${at(0.4)},#a98bff ${at(0.5)},transparent ${at(0.65)},transparent ${at(1)})`
}

const resting: Pointer = { x: 0.5, y: 0.5, hover: false }

// Drifts the idle sheen along as the page scrolls; the tiled
// gradient makes it loop endlessly.
function useScrollSheen() {
  const [sheen, setSheen] = useState(0)

  useEffect(() => {
    function update() {
      setSheen(Math.round(window.scrollY * 0.35))
    }
    update()
    window.addEventListener("scroll", update, {
      passive: true,
    })
    return () =>
      window.removeEventListener("scroll", update)
  }, [])

  return sheen
}

type Foil = Pointer & { sheen: number }

type Spin = { x: number; y: number }

const DRAG_DEGREES_PER_PIXEL = 0.6
const FLICK_FACTOR = 8

const restSpin: Spin = { x: 0, y: 0 }

const stackTiles: { label: string; icon: ReactNode }[] = [
  {
    label: "React",
    icon: (
      <g
        fill="none"
        stroke="#38bdf8"
        strokeWidth="1.2"
        transform="translate(12 12)"
      >
        <circle r="1.8" fill="#38bdf8" stroke="none" />
        <ellipse rx="10" ry="4" />
        <ellipse rx="10" ry="4" transform="rotate(60)" />
        <ellipse rx="10" ry="4" transform="rotate(120)" />
      </g>
    ),
  },
  {
    label: "Next.js",
    icon: (
      <>
        <circle
          cx="12"
          cy="12"
          r="11"
          fill="currentColor"
        />
        <path
          d="M8.5 7.5v9M8.5 7.5l7 9M15.5 7.5v5"
          fill="none"
          strokeWidth="1.6"
          strokeLinecap="round"
          className="stroke-[#fbfaf6] dark:stroke-[#0b0f1a]"
        />
      </>
    ),
  },
  {
    label: "TypeScript",
    icon: (
      <>
        <rect
          x="1"
          y="1"
          width="22"
          height="22"
          rx="4"
          fill="#3178c6"
        />
        <text
          x="12"
          y="17"
          textAnchor="middle"
          fontSize="11"
          fontWeight="700"
          fill="#fff"
        >
          TS
        </text>
      </>
    ),
  },
  {
    label: "Tailwind",
    icon: (
      <path
        fill="#38bdf8"
        d="M12 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12 4.8zM6 12c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.665 17.818 9.026 19.2 12 19.2c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6 12z"
      />
    ),
  },
  {
    label: "Postgres",
    icon: (
      <g
        fill="none"
        stroke="#5b8fc2"
        strokeWidth="1.5"
        strokeLinejoin="round"
      >
        <ellipse cx="12" cy="6" rx="8" ry="3" />
        <path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
      </g>
    ),
  },
  {
    label: "AI",
    icon: (
      <path
        fill="#a78bfa"
        d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z"
      />
    ),
  },
]

const boardStones: [number, number, "b" | "w"][] = [
  [4, 4, "b"],
  [4, 6, "b"],
  [3, 5, "w"],
  [5, 5, "w"],
]

const starPoints: [number, number][] = [[4, 5]]

// The glass theme's hero card: a foil-edged "trading card" that
// tilts toward the pointer, with a holographic sheen and glare
// that follow it. Grabbing it spins it freely and it settles on
// whichever face is nearest.
export function GlassTradingCard({
  onLanded,
}: {
  onLanded?: () => void
}) {
  const lang = useLang()
  const [pointer, setPointer] = useState<Pointer>(resting)
  const [spin, setSpin] = useState<Spin>(restSpin)
  const [dragging, setDragging] = useState(false)
  const drag = useRef({ x: 0, y: 0, vx: 0, vy: 0 })
  const sheen = useScrollSheen()

  function pointerPosition(
    e: PointerEvent<HTMLDivElement>,
  ) {
    const r = e.currentTarget.getBoundingClientRect()
    return {
      x: Math.min(
        1,
        Math.max(0, (e.clientX - r.left) / r.width),
      ),
      y: Math.min(
        1,
        Math.max(0, (e.clientY - r.top) / r.height),
      ),
    }
  }

  function handleDown(e: PointerEvent<HTMLDivElement>) {
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = {
      x: e.clientX,
      y: e.clientY,
      vx: 0,
      vy: 0,
    }
    setDragging(true)
  }

  function handleMove(e: PointerEvent<HTMLDivElement>) {
    if (dragging) {
      const dx = e.clientX - drag.current.x
      const dy = e.clientY - drag.current.y
      drag.current = {
        x: e.clientX,
        y: e.clientY,
        vx: dx * DRAG_DEGREES_PER_PIXEL,
        vy: dy * DRAG_DEGREES_PER_PIXEL,
      }
      setSpin((prev) => ({
        x: prev.x - dy * DRAG_DEGREES_PER_PIXEL,
        y: prev.y + dx * DRAG_DEGREES_PER_PIXEL,
      }))
    }
    if (dragging || e.pointerType === "mouse")
      setPointer({ ...pointerPosition(e), hover: true })
  }

  function handleUp() {
    if (!dragging) return
    const { vx, vy } = drag.current
    setDragging(false)
    setSpin((prev) => ({
      x:
        Math.round((prev.x - vy * FLICK_FACTOR) / 360) *
        360,
      y:
        Math.round((prev.y + vx * FLICK_FACTOR) / 180) *
        180,
    }))
  }

  function handleLeave() {
    if (!dragging) setPointer(resting)
  }

  const { x, y, hover } = pointer
  const rotateX = (0.5 - y) * 30
  const rotateY = (x - 0.5) * 36
  const foil: Foil = { x, y, hover, sheen }

  const pt = lang === "pt"

  return (
    <div
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget) onLanded?.()
      }}
      className="glass-card-fan mx-auto w-full max-w-80 flex-[0_0_auto] sm:w-80 xl:w-96 xl:max-w-96"
    >
      <div
        className="glass-motion"
        style={{
          animation:
            "glass-float 5s ease-in-out infinite alternate",
        }}
      >
        <div
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerUp={handleUp}
          onPointerCancel={handleUp}
          onPointerLeave={handleLeave}
          className={`glass-card-intro select-none ${dragging ? "cursor-grabbing" : "cursor-pointer"}`}
          style={{
            perspective: 1100,
            touchAction: "pan-y",
          }}
        >
          <div
            className="relative rounded-2xl"
            style={{
              transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
              transformStyle: "preserve-3d",
              transition: `transform ${hover ? ".12s ease-out" : "1.4s cubic-bezier(.45,.05,.25,1)"}`,
            }}
          >
            <div
              className="grid rounded-2xl"
              style={{
                boxShadow: `${(0.5 - x) * 50}px ${hover ? 50 : 40}px 80px -20px rgba(15,23,42,.55), 0 0 60px -10px var(--glass-accent)`,

                transform: `rotateX(${spin.x}deg) rotateY(${spin.y}deg)`,
                transformStyle: "preserve-3d",
                transition: dragging
                  ? "box-shadow .3s"
                  : "transform 1s cubic-bezier(.2,.8,.2,1), box-shadow .3s",
              }}
            >
              <CardFace foil={foil}>
                <div
                  className="flex items-center justify-between px-4 py-3"
                  style={{
                    fontFamily: "var(--font-space-grotesk)",
                  }}
                >
                  <span className="text-base font-bold">
                    Philippe Fanaro
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full bg-slate-900/8 px-2.5 py-0.5 text-sm font-bold dark:bg-white/10">
                    <svg
                      aria-hidden="true"
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                    >
                      <circle
                        cx="6"
                        cy="6"
                        r="5.5"
                        fill="currentColor"
                      />
                    </svg>
                    Fox 7d
                  </span>
                </div>
                <div className="relative mx-3 aspect-[4/5.3] overflow-hidden rounded-lg border border-slate-900/15 dark:border-white/20">
                  <Image
                    src="/pictures/philippe_playing_go.png"
                    alt={
                      pt
                        ? "Philippe Fanaro diante de um goban"
                        : "Philippe Fanaro at a goban"
                    }
                    fill
                    priority
                    draggable={false}
                    sizes="340px"
                    className="object-cover object-[50%_18%]"
                  />
                </div>
                <div className="flex flex-col gap-2.5 px-4 pt-3.5 pb-4">
                  <div className="text-[11px] tracking-[.14em] text-indigo-600 uppercase dark:text-[#a5b4fc]">
                    {pt
                      ? "Programador · Professor de Go"
                      : "Developer · Go teacher"}
                  </div>
                  <CardRow
                    label="Full Stack"
                    value="React · TS · Next.js · AI"
                    divided
                  />
                  <CardRow
                    label="Go"
                    value={
                      pt
                        ? "Fox 7 dan · Autor"
                        : "Fox 7 dan · Author"
                    }
                  />
                </div>
              </CardFace>
              <CardFace foil={foil} back>
                <div
                  className="flex items-center justify-between px-4 py-3"
                  style={{
                    fontFamily: "var(--font-space-grotesk)",
                  }}
                >
                  <span className="text-base font-bold">
                    {pt
                      ? "Pedras & Stack"
                      : "Stones & Stack"}
                  </span>
                  <Image
                    src="/logos/fanaro.io.svg"
                    alt="neofanaro.io"
                    width={24}
                    height={24}
                    draggable={false}
                  />
                </div>
                <div
                  className="relative mx-3 flex-1 overflow-hidden rounded-lg border border-slate-900/15 dark:border-white/20"
                  style={{
                    backgroundImage: `url(${goViewerKayaTheme.backgroundImage})`,
                    backgroundSize: "cover",
                  }}
                >
                  <GoBoardArt />
                </div>
                <div className="grid grid-cols-3 gap-2 px-3 pt-3 pb-3.5">
                  {stackTiles.map((tile) => (
                    <div
                      key={tile.label}
                      className="flex flex-col items-center gap-1 rounded-lg bg-slate-900/6 py-2 text-[10px] font-semibold dark:bg-white/8"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        className="size-6"
                      >
                        {tile.icon}
                      </svg>
                      {tile.label}
                    </div>
                  ))}
                </div>
              </CardFace>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function CardFace({
  foil,
  back = false,
  children,
}: {
  foil: Foil
  back?: boolean
  children: ReactNode
}) {
  const { x, y, hover, sheen } = foil

  return (
    <div
      className="relative col-start-1 row-start-1 flex rounded-2xl p-[5.5px] [-webkit-backface-visibility:hidden] [backface-visibility:hidden]"
      style={{
        transform: back ? "rotateY(180deg)" : undefined,
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-2xl p-[5.5px]"
        style={{
          background: `conic-gradient(from ${Math.round(x * 360)}deg,#d7ddf5,#e6c8ee,#eee2b8,#c4ece6,#c3caf0,#d7ddf5)`,
          mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          maskComposite: "exclude",
          WebkitMask:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
        }}
      />
      <div className="relative flex flex-1 flex-col overflow-hidden rounded-[10.5px] bg-[#e8efff]/80 text-slate-900 dark:bg-[#111a3c]/80 dark:text-[#f8fafc]">
        {children}
        <div
          aria-hidden="true"
          className="glass-motion pointer-events-none absolute inset-0 mix-blend-normal dark:mix-blend-color-dodge"
          style={{
            background: sheenGradient(
              hover ? (x + y) * 0.5 * SHEEN_PERIOD : sheen,
            ),
            opacity: hover ? 0.32 : 0.2,
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mix-blend-overlay"
          style={{
            background: `radial-gradient(circle at ${x * 100}% ${y * 100}%,rgba(255,255,255,.5),rgba(255,255,255,0) 42%)`,
            opacity: hover ? 1 : 0,
          }}
        />
      </div>
    </div>
  )
}

function GoBoardArt() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 9 11"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 size-full"
    >
      <defs>
        <filter
          id="card-stone-shadow"
          x="-30%"
          y="-30%"
          width="160%"
          height="160%"
        >
          <feDropShadow
            dx="0.04"
            dy="0.07"
            stdDeviation="0.06"
            floodColor="#000"
            floodOpacity="0.55"
          />
        </filter>
      </defs>
      <g
        stroke={goViewerKayaTheme.gridColor}
        strokeWidth="0.05"
      >
        {Array.from({ length: 9 }, (_, i) => (
          <line
            key={`v${i}`}
            x1={i + 0.5}
            x2={i + 0.5}
            y1="0.5"
            y2="10.5"
          />
        ))}
        {Array.from({ length: 11 }, (_, i) => (
          <line
            key={`h${i}`}
            x1="0.5"
            x2="8.5"
            y1={i + 0.5}
            y2={i + 0.5}
          />
        ))}
      </g>
      {starPoints.map(([c, r]) => (
        <circle
          key={`s${c}-${r}`}
          cx={c + 0.5}
          cy={r + 0.5}
          r="0.09"
          fill={goViewerKayaTheme.gridColor}
        />
      ))}
      {boardStones.map(([c, r, color]) => (
        <circle
          key={`${c}-${r}`}
          cx={c + 0.5}
          cy={r + 0.5}
          r="0.46"
          fill={
            color === "b"
              ? defaultBlackStoneColor
              : defaultWhiteStoneColor
          }
          stroke={
            color === "w"
              ? defaultWhiteStoneBorderColor
              : undefined
          }
          strokeWidth="0.03"
          filter="url(#card-stone-shadow)"
        />
      ))}
    </svg>
  )
}

function CardRow({
  label,
  value,
  divided = false,
}: {
  label: string
  value: string
  divided?: boolean
}) {
  return (
    <div
      className={`flex justify-between text-[13px] ${divided ? "border-t border-slate-900/12 pt-2.5 dark:border-white/12" : ""}`}
    >
      <span className="text-slate-600 dark:text-[#cbd5e1]">
        {label}
      </span>
      <span className="font-semibold">{value}</span>
    </div>
  )
}
