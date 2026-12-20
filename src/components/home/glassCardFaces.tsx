import type { ReactNode } from "react"

import Image from "next/image"

import {
  defaultBlackStoneColor,
  defaultWhiteStoneBorderColor,
  defaultWhiteStoneColor,
  goViewerKayaTheme,
} from "../goViewer/goViewerTheme"

export type Foil = {
  x: number
  y: number
  hover: boolean
  sheen: number
}

const SHEEN_PERIOD = 520

// A repeating band (rather than a tiled image) so the loop has no seam.
function sheenGradient(offset: number) {
  const at = (fraction: number) =>
    `${offset + fraction * SHEEN_PERIOD}px`
  return `repeating-linear-gradient(115deg,transparent ${at(0)},#ff7eb3 ${at(0.2)},#ffd36e ${at(0.3)},#7afcff ${at(0.4)},#a98bff ${at(0.5)},transparent ${at(0.65)},transparent ${at(1)})`
}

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

export function CardBackFace({
  foil,
  pt,
}: {
  foil: Foil
  pt: boolean
}) {
  return (
    <CardFace foil={foil} back>
      <div
        className="flex items-center justify-between px-4 py-3"
        style={{
          fontFamily: "var(--font-space-grotesk)",
        }}
      >
        <span className="text-base font-bold">
          {pt ? "Pedras & Stack" : "Stones & Stack"}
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
  )
}

export function CardFace({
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
        outline: "1px solid transparent",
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

export function CardRow({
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
