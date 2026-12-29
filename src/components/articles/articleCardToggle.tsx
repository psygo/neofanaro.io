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
      className={`glass:flex mt-1 hidden w-fit cursor-pointer items-center gap-1.5 rounded-full px-2 py-0.5 text-sm transition duration-300 ${
        showCard
          ? "bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
          : "text-slate-500 hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-slate-800"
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
