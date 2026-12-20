"use client"

import { useRef, useState } from "react"

import { useLang } from "@hooks/useLang"

type ArticleSearchProps = {
  value: string
  onChange: (value: string) => void
}

const controlClassName =
  "rounded-lg border border-gray-300 bg-gray-50 text-gray-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"

export function ArticleSearch({
  value,
  onChange,
}: ArticleSearchProps) {
  const lang = useLang()
  const inputRef = useRef<HTMLInputElement>(null)
  const [open, setOpen] = useState(value !== "")

  const label = lang === "pt" ? "Buscar" : "Search"

  function openSearch() {
    setOpen(true)
    requestAnimationFrame(() => inputRef.current?.focus())
  }

  function closeSearch() {
    onChange("")
    setOpen(false)
  }

  return (
    <div className="flex items-center gap-2">
      <div
        className={`overflow-hidden transition-[width,opacity] duration-300 ${open ? "w-40 opacity-100 sm:w-64" : "w-0 opacity-0"}`}
      >
        <input
          ref={inputRef}
          type="text"
          value={value}
          tabIndex={open ? 0 : -1}
          placeholder={`${label}…`}
          aria-label={label}
          onChange={(e) => onChange(e.target.value)}
          onBlur={() => {
            if (value === "") setOpen(false)
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") closeSearch()
          }}
          className={`${controlClassName} w-full px-3 py-1.5 text-sm outline-none focus:border-indigo-400`}
        />
      </div>
      <button
        type="button"
        onMouseDown={(e) => e.preventDefault()}
        onClick={open ? closeSearch : openSearch}
        title={
          open
            ? lang === "pt"
              ? "Fechar"
              : "Close"
            : label
        }
        className={`${controlClassName} flex cursor-pointer items-center justify-center p-2 hover:bg-gray-100 dark:hover:bg-slate-700`}
      >
        <svg
          className="size-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <>
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" />
            </>
          )}
        </svg>
      </button>
    </div>
  )
}
