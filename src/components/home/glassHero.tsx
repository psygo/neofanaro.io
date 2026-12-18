"use client"

import Image from "next/image"

import { useLang } from "@hooks/useLang"

import { softwareStack } from "@/src/app/software/softwareProjects"

import { LangLink } from "@components/common/langLink"

import { GlassTradingCard } from "./glassTradingCard"

// The glass theme's home page hero. The default theme keeps
// <PresentationSection>; each hides under the other's theme.
export function GlassHero() {
  const lang = useLang()
  const pt = lang === "pt"

  return (
    <section className="glass:flex hidden flex-wrap items-center gap-14 pt-4 sm:pt-8">
      <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-6">
        <span className="glass-chip inline-flex items-center gap-2 self-start rounded-full px-3 py-1.5 text-xs text-(--glass-label)">
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-[#22c55e] shadow-[0_0_0_3px_rgba(34,197,94,.2)]"
          />
          {pt
            ? "Aberto a alunos e projetos · Brasil"
            : "Open to students and projects · Brazil"}
        </span>
        <h1 className="text-5xl leading-none font-bold tracking-[-.03em] text-(--glass-head) sm:text-7xl">
          Philippe Fanaro
        </h1>
        <p className="max-w-140 text-lg leading-relaxed text-(--glass-body) sm:text-xl">
          {pt
            ? "Desenvolvo produtos full-stack e ensino o jogo de Go. Aqui compartilho meu trabalho e conteúdo útil nesses dois ramos um tanto distintos."
            : "I build full-stack products and teach the game of Go. This is where I share my work and useful writing on two quite distinct fields."}
        </p>
        <div className="flex flex-wrap gap-3">
          <LangLink
            href="/software"
            className="glass-button flex items-center gap-2 rounded-[14px] px-5.5 py-3.5 font-semibold transition hover:opacity-90"
          >
            {pt ? "Ver projetos" : "See projects"}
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
            {pt
              ? "Agende uma partida educativa grátis"
              : "Book a free teaching game"}
          </LangLink>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2.5">
          <span className="mr-1 text-xs tracking-[.14em] text-(--glass-faint) uppercase">
            {pt ? "Feito com" : "Built with"}
          </span>
          {softwareStack.map((tech) => (
            <a
              key={tech.name}
              href={tech.href}
              target="_blank"
              rel="noreferrer noopener"
              className="glass-chip inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs transition hover:text-(--glass-head)"
            >
              <Image
                src={tech.src}
                alt=""
                width={16}
                height={16}
                className="h-4 w-4 dark:invert"
              />
              {tech.name}
            </a>
          ))}
        </div>
      </div>
      <GlassTradingCard />
    </section>
  )
}
