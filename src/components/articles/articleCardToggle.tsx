"use client"

import { useLang } from "@hooks"

import { useArticleCard } from "../common/articleCardProvider"

export function ArticleCardToggle() {
  const pt = useLang() === "pt"
  const { showCard, toggleCard } = useArticleCard()

  return (
    <button
      type="button"
      onClick={toggleCard}
      aria-pressed={showCard}
      className={`glass:flex mt-1 hidden w-fit cursor-pointer items-center gap-1.5 rounded-2xl border border-(--glass-chip-border) px-2 py-0.5 text-xs font-semibold transition duration-300 ${
        showCard
          ? "bg-(--glass-chip) text-(--glass-body)"
          : "text-slate-500 hover:bg-(--glass-chip) dark:text-slate-400"
      }`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="size-3.5"
      >
        <rect x="3" y="5" width="18" height="14" rx="3" />
      </svg>
      {pt ? "Cartão" : "Card"}
    </button>
  )
}
