"use client"

import { useEffect, useRef, useState } from "react"
import { usePathname, useRouter } from "next/navigation"

import { get_articles } from "@actions"

import type { ArticleWithVotes } from "@types"

import { useLang } from "@hooks/useLang"
import { useThemeToggle } from "@hooks/useThemeToggle"
import {
  articleMatchesSearch,
  localizedText,
  matchesSearch,
} from "@utils"

type Command = {
  id: string
  group: string
  label: string
  detail?: string
  keywords?: string
  run: () => void
}

const RECENT_ARTICLES = 5
const MAX_ARTICLE_RESULTS = 8

export function CommandPalette() {
  const lang = useLang()
  const router = useRouter()
  const pathname = usePathname()
  const { resolvedTheme, toggle } = useThemeToggle()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [active, setActive] = useState(0)
  const [articles, setArticles] = useState<
    ArticleWithVotes[]
  >([])
  const requestedArticles = useRef(false)
  const listRef = useRef<HTMLUListElement>(null)

  const pt = lang === "pt"

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault()
        setOpen((current) => !current)
        setQuery("")
        setActive(0)
      }
    }
    document.addEventListener("keydown", handleKeyDown)
    return () =>
      document.removeEventListener("keydown", handleKeyDown)
  }, [])

  useEffect(() => {
    if (!open || requestedArticles.current) return
    requestedArticles.current = true
    get_articles().then((result) => {
      if (result) setArticles(result)
    })
  }, [open])

  useEffect(() => {
    listRef.current
      ?.querySelector("[data-active]")
      ?.scrollIntoView({ block: "nearest" })
  }, [active, query])

  function go(path: string) {
    router.push(pt ? `${path}?lang=pt` : path)
  }

  const pages: Command[] = [
    [pt ? "Início" : "Home", "/"],
    [pt ? "Aulas de Go" : "Go Lessons", "/teacher"],
    ["Software", "/software"],
    [pt ? "Artigos" : "Articles", "/articles"],
    [pt ? "Loja" : "Store", "/store"],
    [pt ? "Perfil" : "Profile", "/profile"],
  ].map(([label, path]) => ({
    id: `page-${path}`,
    group: pt ? "Páginas" : "Pages",
    label,
    run: () => go(path),
  }))

  const actions: Command[] = [
    {
      id: "toggle-theme",
      group: pt ? "Ações" : "Actions",
      label:
        resolvedTheme === "dark"
          ? pt
            ? "Mudar para o tema claro"
            : "Switch to light mode"
          : pt
            ? "Mudar para o tema escuro"
            : "Switch to dark mode",
      keywords: "theme dark light tema escuro claro",
      run: toggle,
    },
    {
      id: "toggle-lang",
      group: pt ? "Ações" : "Actions",
      label: pt
        ? "Switch to English"
        : "Mudar para português",
      keywords: "language idioma lang english português",
      run: () =>
        router.push(pt ? pathname : `${pathname}?lang=pt`),
    },
  ]

  const articleCommands: Command[] = articles.map(
    (post) => ({
      id: `article-${post.id}`,
      group: pt ? "Artigos" : "Articles",
      label: localizedText(
        post.titleEn,
        post.titlePt,
        lang,
      ),
      detail: post.tags.join(" · "),
      run: () => go(`/articles/${post.path}`),
    }),
  )

  const trimmed = query.trim()
  const results: Command[] = trimmed
    ? [
        ...[...pages, ...actions].filter((command) =>
          matchesSearch(
            trimmed,
            command.label,
            command.keywords ?? "",
          ),
        ),
        ...articleCommands
          .filter((_, i) =>
            articleMatchesSearch(articles[i], trimmed),
          )
          .slice(0, MAX_ARTICLE_RESULTS),
      ]
    : [
        ...pages,
        ...actions,
        ...articleCommands.slice(0, RECENT_ARTICLES),
      ]

  function close() {
    setOpen(false)
  }

  function runCommand(command: Command | undefined) {
    if (!command) return
    close()
    command.run()
  }

  function handleInputKeyDown(
    e: React.KeyboardEvent<HTMLInputElement>,
  ) {
    if (e.key === "Escape") close()
    else if (e.key === "ArrowDown") {
      e.preventDefault()
      setActive((i) => Math.min(i + 1, results.length - 1))
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setActive((i) => Math.max(i - 1, 0))
    } else if (e.key === "Enter") {
      e.preventDefault()
      runCommand(results[active])
    }
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 px-4 pt-[14vh] backdrop-blur-sm"
      onClick={close}
    >
      <div
        role="dialog"
        aria-label={pt ? "Busca global" : "Search"}
        className="glass:glass-popover flex max-h-[70vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <input
          autoFocus
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setActive(0)
          }}
          onKeyDown={handleInputKeyDown}
          placeholder={
            pt
              ? "Buscar artigos, páginas e ações…"
              : "Search articles, pages and actions…"
          }
          className="w-full border-b border-gray-200 bg-transparent px-5 py-4 text-base outline-none dark:border-slate-700"
        />
        <ul ref={listRef} className="overflow-y-auto p-2">
          {results.length === 0 && (
            <li className="px-3 py-6 text-center text-sm text-slate-500 dark:text-slate-400">
              {pt ? "Nada encontrado" : "No results"}
            </li>
          )}
          {results.map((command, i) => (
            <li key={command.id}>
              {(i === 0 ||
                results[i - 1].group !== command.group) && (
                <div className="px-3 pt-3 pb-1 text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                  {command.group}
                </div>
              )}
              <button
                type="button"
                data-active={i === active ? "" : undefined}
                onMouseMove={() => setActive(i)}
                onClick={() => runCommand(command)}
                className={`flex w-full cursor-pointer items-baseline justify-between gap-3 rounded-lg px-3 py-2 text-left ${i === active ? "glass:bg-(--glass-hi) bg-slate-100 dark:bg-slate-800" : ""}`}
              >
                <span className="truncate font-medium">
                  {command.label}
                </span>
                {command.detail && (
                  <span className="shrink-0 text-xs text-slate-500 dark:text-slate-400">
                    {command.detail}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
