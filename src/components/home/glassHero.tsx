"use client"

import { useEffect, type CSSProperties } from "react"

import { useLang } from "@hooks/useLang"

import { LangLink } from "@components/common/langLink"
import { TypewriterText } from "@components/common/typewriterText"

import { GlassTradingCard } from "./glassTradingCard"

const NAV_REVEAL_DELAY_MS = 3000

// The glass theme's home page hero. The default theme keeps
// <PresentationSection>; each hides under the other's theme.
export function GlassHero() {
  const lang = useLang()
  const pt = lang === "pt"

  useEffect(() => {
    const root = document.documentElement
    root.classList.add("hero-intro")
    const reveal = setTimeout(
      () => root.classList.remove("hero-intro"),
      NAV_REVEAL_DELAY_MS,
    )
    return () => {
      clearTimeout(reveal)
      root.classList.remove("hero-intro")
    }
  }, [])

  return (
    <section className="glass:flex hidden min-h-[calc(100svh-7rem)] flex-wrap content-center items-center gap-14">
      <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-6">
        <h1 className="glass-drop-in text-5xl leading-none font-bold tracking-[-.03em] text-(--glass-head) sm:text-7xl">
          Philippe Fanaro
        </h1>
        <TypewriterText
          startDelay={2400}
          className="max-w-140 text-lg leading-relaxed text-(--glass-body) sm:text-xl"
          text={
            pt
              ? "Desenvolvo produtos full-stack e ensino o jogo de Go. Aqui compartilho meu trabalho e conteúdo útil nesses dois ramos um tanto distintos."
              : "I build full-stack products and teach the game of Go. This is where I share my work and useful writing on those two quite distinct fields."
          }
        />
        <div
          className="glass-drop-in flex flex-wrap gap-3"
          style={{ "--delay": "1.4s" } as CSSProperties}
        >
          <LangLink
            href="/software"
            className="glass-surface flex items-center gap-2 rounded-[14px] px-5.5 py-3.5 font-semibold text-(--glass-head) transition hover:bg-(--glass-surface-hover)"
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
            className="glass-surface flex items-center gap-2.5 rounded-[14px] px-5.5 py-3.5 font-semibold text-(--glass-head) transition hover:bg-(--glass-surface-hover)"
          >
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
            {pt ? "Agende uma Aula" : "Book a Lesson"}
          </LangLink>
        </div>
      </div>
      <GlassTradingCard />
    </section>
  )
}
