"use client"

import { useEffect, useState, type MouseEvent } from "react"

import Image from "next/image"

import { useLang } from "@hooks/useLang"

type Pointer = { x: number; y: number; hover: boolean }

const resting: Pointer = { x: 0.5, y: 0.5, hover: false }

function prefersReducedMotion() {
  return window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches
}

// Slides the idle sheen back and forth as the page scrolls, like
// the default theme's foil image does.
function useScrollSheen() {
  const [sheen, setSheen] = useState(50)

  useEffect(() => {
    function update() {
      setSheen(
        Math.round(
          50 + 50 * Math.sin(window.scrollY / 180),
        ),
      )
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

// The glass theme's hero card: a foil-edged "trading card" that
// tilts toward the pointer, with a holographic sheen and glare
// that follow it.
export function GlassTradingCard() {
  const lang = useLang()
  const [pointer, setPointer] = useState<Pointer>(resting)
  const sheen = useScrollSheen()

  function tilt(e: MouseEvent<HTMLDivElement>) {
    if (prefersReducedMotion()) return
    const r = e.currentTarget.getBoundingClientRect()
    setPointer({
      x: Math.min(
        1,
        Math.max(0, (e.clientX - r.left) / r.width),
      ),
      y: Math.min(
        1,
        Math.max(0, (e.clientY - r.top) / r.height),
      ),
      hover: true,
    })
  }

  const { x, y, hover } = pointer
  const rotateX = (0.5 - y) * 30
  const rotateY = (x - 0.5) * 36
  const lift = hover ? "translateZ(40px) scale(1.05)" : ""

  const pt = lang === "pt"

  return (
    <div
      className="glass-motion mx-auto w-full max-w-90 flex-[0_0_auto] sm:w-90"
      style={{
        animation:
          "glass-float 5s ease-in-out infinite alternate",
      }}
    >
      <div
        onMouseMove={tilt}
        onMouseLeave={() => setPointer(resting)}
        style={{ perspective: 1100 }}
      >
        <div
          className="relative rounded-2xl p-1.75"
          style={{
            background: `conic-gradient(from ${Math.round(x * 360)}deg,#c7d2fe,#f0abfc,#fde68a,#99f6e4,#a5b4fc,#c7d2fe)`,
            transform: `${lift} rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
            transformStyle: "preserve-3d",
            transition: `transform ${hover ? ".12s ease-out" : ".7s cubic-bezier(.2,.8,.2,1)"}, box-shadow .3s`,
            boxShadow: `${(0.5 - x) * 50}px ${hover ? 50 : 40}px 80px -20px rgba(15,23,42,.55), 0 0 60px -10px var(--glass-accent)`,
          }}
        >
          <div className="relative flex flex-col overflow-hidden rounded-[11px] bg-[#fbfaf6] text-slate-900 dark:bg-[#0b0f1a] dark:text-[#f8fafc]">
            <div
              className="flex items-center justify-between px-4 py-3"
              style={{
                fontFamily: "var(--font-space-grotesk)",
              }}
            >
              <span className="text-[15px] font-bold tracking-[.08em]">
                PHILIPPE FANARO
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
                sizes="340px"
                className="object-cover object-[50%_18%] transition-transform duration-300 ease-out"
                style={{
                  transform: hover
                    ? `scale(1.08) translate(${(0.5 - x) * 14}px, ${(0.5 - y) * 14}px)`
                    : undefined,
                }}
              />
            </div>
            <div className="flex flex-col gap-2.5 px-4 pt-3.5 pb-4">
              <div className="text-[11px] tracking-[.14em] text-indigo-600 uppercase dark:text-[#a5b4fc]">
                {pt
                  ? "Programador · Professor de Go"
                  : "Developer · Go teacher"}
              </div>
              <CardRow
                label="Full-stack"
                value="React · TS · Next.js"
                divided
              />
              <CardRow
                label="Go"
                value={
                  pt
                    ? "Fox 6–7 dan · Livros"
                    : "Fox 6–7 dan · Books"
                }
              />
              <div className="flex items-center justify-between border-t border-slate-900/12 pt-2.5 text-[11px] text-slate-500 dark:border-white/12 dark:text-[#94a3b8]">
                <span>
                  No. 001 / 001 · {pt ? "Brasil" : "Brazil"}
                </span>
                <Image
                  src="/software_work/star.svg"
                  alt=""
                  width={14}
                  height={14}
                />
              </div>
            </div>
            <div
              aria-hidden="true"
              className="glass-motion pointer-events-none absolute inset-0 mix-blend-multiply dark:mix-blend-color-dodge"
              style={{
                background:
                  "linear-gradient(115deg,transparent 20%,#ff7eb3 30%,#ffd36e 38%,#7afcff 46%,#a98bff 54%,transparent 64%)",
                backgroundSize: "300% 300%",
                backgroundPosition: hover
                  ? `${x * 100}% ${y * 100}%`
                  : `${sheen}% ${sheen}%`,
                opacity: hover ? 0.55 : 0.4,
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 mix-blend-overlay"
              style={{
                background:
                  "repeating-linear-gradient(55deg,rgba(255,255,255,.07) 0 1px,transparent 1px 5px)",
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
      </div>
    </div>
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
