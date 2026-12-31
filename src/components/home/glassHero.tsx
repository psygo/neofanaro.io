"use client"

import {
  useEffect,
  useState,
  type CSSProperties,
} from "react"

import { useLang } from "@hooks/useLang"

import { heroIntroClass } from "@utils"

import { LangLink } from "@components/common/langLink"

import { GlassTradingCard } from "./glassTradingCard"

import {
  INTRO_MS,
  NAV_REVEAL_DELAY_MS,
  hasHomeIntroPlayed,
  markHomeIntroPlayed,
} from "./homeIntro"

// The glass theme's home page hero. The default theme keeps
// <PresentationSection>; each hides under the other's theme.
export function GlassHero() {
  const lang = useLang()
  const pt = lang === "pt"
  const [skipIntro] = useState(hasHomeIntroPlayed)
  const [introDone, setIntroDone] = useState(skipIntro)
  const dropIn = introDone ? "" : "glass-drop-in"

  useEffect(() => {
    if (skipIntro) return
    const finish = setTimeout(() => {
      markHomeIntroPlayed()
      setIntroDone(true)
    }, INTRO_MS)
    return () => clearTimeout(finish)
  }, [skipIntro])

  useEffect(() => {
    if (skipIntro) return
    const root = document.documentElement
    root.classList.add(heroIntroClass)
    const reveal = setTimeout(
      () => root.classList.remove(heroIntroClass),
      NAV_REVEAL_DELAY_MS,
    )
    return () => {
      clearTimeout(reveal)
      root.classList.remove(heroIntroClass)
    }
  }, [skipIntro])

  return (
    <section className="glass:flex hidden min-h-[calc(100svh-9.625rem)] flex-wrap content-center items-center justify-center gap-14 2xl:gap-21">
      <div className="flex max-w-140 min-w-0 flex-[1_1_480px] flex-col gap-6 max-[919px]:items-center max-[919px]:text-center">
        <h1
          className={`${dropIn} text-5xl leading-none font-bold tracking-[-.03em] sm:text-7xl`}
        >
          <span className="glass-holo-text">
            Philippe Fanaro
          </span>
        </h1>
        <p
          className={`${dropIn} text-lg leading-relaxed text-(--glass-body) sm:text-xl`}
          style={{ "--delay": "2.4s" } as CSSProperties}
        >
          {pt
            ? "Desenvolvo produtos full-stack e ensino o jogo de Go. Aqui compartilho meu trabalho e conteúdo útil nesses dois ramos um tanto distintos."
            : "I build full-stack products and teach the game of Go. This is where I share my work and useful writing on those two quite distinct fields."}
        </p>
        <div
          className={`${dropIn} flex flex-wrap gap-3 max-[919px]:justify-center`}
          style={{ "--delay": "1.4s" } as CSSProperties}
        >
          <LangLink
            href="/software"
            className="glass-surface glass-holo-border flex items-center gap-2 rounded-[14px] px-5.5 py-3.5 font-semibold text-(--glass-head) transition hover:bg-(--glass-surface-hover)"
          >
            {pt ? "Ver Projetos" : "See Projects"}
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </LangLink>
          <LangLink
            href="/teacher"
            className="glass-surface glass-holo-border flex items-center gap-2.5 rounded-[14px] px-5.5 py-3.5 font-semibold text-(--glass-head) transition hover:bg-(--glass-surface-hover)"
          >
            {pt ? "Agende uma Aula" : "Book a Lesson"}
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
            >
              <circle
                cx="8.5"
                cy="12"
                r="6"
                fill="#11151f"
                stroke="var(--glass-head)"
                strokeWidth="1"
              />
              <circle
                cx="15.5"
                cy="12"
                r="6"
                fill="#f8fafc"
                stroke="#11151f"
                strokeWidth="1"
              />
            </svg>
          </LangLink>
        </div>
      </div>
      <GlassTradingCard skipIntro={skipIntro} />
    </section>
  )
}
