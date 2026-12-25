"use client"

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react"

import Image from "next/image"

import { useLang } from "@hooks/useLang"

import {
  CardBackFace,
  CardFace,
  CardRow,
  type Foil,
} from "./glassCardFaces"
import { SWAY_DELAY_MS } from "./homeIntro"

type Pointer = { x: number; y: number; hover: boolean }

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

type Spin = { x: number; y: number }

const DRAG_DEGREES_PER_PIXEL = 0.6
const FLICK_FACTOR = 8

const restSpin: Spin = { x: 0, y: 0 }

// The glass theme's hero card: a foil-edged "trading card" that
// tilts toward the pointer, with a holographic sheen and glare
// that follow it. Grabbing it spins it freely and it settles on
// whichever face is nearest.
export function GlassTradingCard({
  skipIntro = false,
}: {
  skipIntro?: boolean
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
      className={`${skipIntro ? "" : "glass-card-fade-in"} mx-auto w-full max-w-80 flex-[0_0_auto] max-sm:[zoom:0.85] sm:w-80 xl:w-96 xl:max-w-96`}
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
          className={`glass-card-sway select-none ${dragging ? "cursor-grabbing" : "cursor-pointer"}`}
          style={{
            perspective: 1100,
            ...(skipIntro
              ? {}
              : ({
                  "--sway-delay": `${SWAY_DELAY_MS}ms`,
                } as CSSProperties)),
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
                willChange: "transform",
                outline: "1px solid transparent",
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
              <CardBackFace foil={foil} pt={pt} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
