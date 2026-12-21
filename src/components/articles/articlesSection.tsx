"use client"

import { useEffect, useState } from "react"
import {
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation"

import { get_articles } from "@actions"

import {
  glassMainMaxWidthRem,
  mainMaxWidthRem,
} from "@styles"

import { OrderBy, SortDirection } from "@types"

import { articleMatchesSearch } from "@utils"

import { useLang } from "@hooks/useLang"

import { useArticles } from "@providers/articlesProvider"

import { Modal } from "@components/common/modal"
import { MultiSelect } from "@components/common/multiSelect"
import { Pagination } from "@components/common/pagination"
import { Select } from "@components/common/select"
import { useSiteTheme } from "@components/common/siteThemeProvider"

import { ArticleCard } from "./articleCard"
import { ArticleSearch } from "./articleSearch"
import { ArticleWidthSlider } from "./articleWidthSlider"

const ARTICLES_PER_PAGE = 10

function tagsFromUrl(searchParams: URLSearchParams) {
  const raw = searchParams.get("tags")
  return raw ? raw.split(",").filter(Boolean) : []
}

function orderByFromUrl(searchParams: URLSearchParams) {
  return searchParams.get("orderBy") === "views"
    ? OrderBy.views
    : OrderBy.date
}

function directionFromUrl(
  searchParams: URLSearchParams,
): SortDirection {
  return searchParams.get("direction") === "asc"
    ? "asc"
    : "desc"
}

export function ArticlesSection() {
  const lang = useLang()
  const { articles, setArticles, allTags } = useArticles()
  const { siteTheme } = useSiteTheme()
  const [maxWidth, setMaxWidth] = useState<number | null>(
    null,
  )
  const widthLimit =
    siteTheme === "glass"
      ? glassMainMaxWidthRem
      : mainMaxWidthRem
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [selectedTags, setSelectedTags] = useState<
    string[]
  >(() => tagsFromUrl(searchParams))
  const [orderBy, setOrderBy] = useState(() =>
    orderByFromUrl(searchParams),
  )
  const [direction, setDirection] = useState<SortDirection>(
    () => directionFromUrl(searchParams),
  )
  const [query, setQuery] = useState(
    () => searchParams.get("q") ?? "",
  )
  const [filtersOpen, setFiltersOpen] = useState(false)
  const pageFromUrl = Number(searchParams.get("page"))
  const page = pageFromUrl > 0 ? pageFromUrl : 1

  function updateParams(
    updates: Record<string, string | null>,
  ) {
    const params = new URLSearchParams(
      searchParams.toString(),
    )
    for (const [key, value] of Object.entries(updates)) {
      if (value === null) params.delete(key)
      else params.set(key, value)
    }
    router.replace(`${pathname}?${params.toString()}`, {
      scroll: false,
    })
  }

  function setPage(newPage: number) {
    updateParams({
      page: newPage > 1 ? String(newPage) : null,
    })
  }

  // Filters present in the URL on first load (e.g. a link in from the
  // home page's featured categories) aren't reflected in the articles
  // fetched server-side for `allTags`/`initialArticles`, so refetch
  // once against them.
  useEffect(() => {
    const tags = tagsFromUrl(searchParams)
    const initialOrderBy = orderByFromUrl(searchParams)
    const initialDirection = directionFromUrl(searchParams)
    if (
      tags.length > 0 ||
      initialOrderBy !== OrderBy.date ||
      initialDirection !== "desc"
    ) {
      refetch(tags, initialOrderBy, initialDirection, false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function refetch(
    tags: string[],
    newOrderBy: OrderBy,
    newDirection: SortDirection,
    resetPage = true,
  ) {
    const filtered = await get_articles(
      newOrderBy,
      false,
      tags.length > 0 ? tags : undefined,
      newDirection,
    )
    if (filtered) setArticles(filtered)
    if (resetPage) setPage(1)
  }

  function handleTagsChange(tags: string[]) {
    setSelectedTags(tags)
    refetch(tags, orderBy, direction, false)
    updateParams({
      tags: tags.length > 0 ? tags.join(",") : null,
      page: null,
    })
  }

  function handleQueryChange(value: string) {
    setQuery(value)
    updateParams({
      q: value.trim() ? value : null,
      page: null,
    })
  }

  function handleOrderByChange(value: string) {
    const newOrderBy =
      value === "views" ? OrderBy.views : OrderBy.date
    setOrderBy(newOrderBy)
    refetch(selectedTags, newOrderBy, direction, false)
    updateParams({
      orderBy:
        newOrderBy === OrderBy.views ? "views" : null,
      page: null,
    })
  }

  function handleDirectionChange(value: string) {
    const newDirection = value as SortDirection
    setDirection(newDirection)
    refetch(selectedTags, orderBy, newDirection, false)
    updateParams({
      direction: newDirection === "asc" ? "asc" : null,
      page: null,
    })
  }

  const matchingArticles = query.trim()
    ? articles.filter((post) =>
        articleMatchesSearch(post, query),
      )
    : articles
  const pageCount = Math.max(
    Math.ceil(matchingArticles.length / ARTICLES_PER_PAGE),
    1,
  )
  const visibleArticles = matchingArticles.slice(
    (page - 1) * ARTICLES_PER_PAGE,
    page * ARTICLES_PER_PAGE,
  )

  return (
    <section
      className="mx-auto flex w-full flex-col items-center gap-3"
      style={
        maxWidth === null
          ? undefined
          : { maxWidth: `${maxWidth}rem` }
      }
    >
      <div className="flex w-full flex-row items-center justify-between px-6">
        <h2 className="text-2xl font-black">
          {lang === "pt" ? "Artigos" : "Articles"}
        </h2>
        <div className="flex items-center gap-2">
          <ArticleSearch
            value={query}
            onChange={handleQueryChange}
          />
          <button
            type="button"
            onClick={() => setFiltersOpen(true)}
            title={lang === "pt" ? "Filtros" : "Filters"}
            className="flex cursor-pointer items-center justify-center rounded-lg border border-gray-300 bg-gray-50 p-2 text-gray-600 hover:bg-gray-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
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
              <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" />
            </svg>
          </button>
          <ArticleWidthSlider
            maxWidth={maxWidth ?? widthLimit}
            limit={widthLimit}
            setMaxWidth={setMaxWidth}
          />
        </div>
      </div>
      <Modal
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        title={lang === "pt" ? "Filtros" : "Filters"}
      >
        <Select
          value={
            orderBy === OrderBy.views ? "views" : "date"
          }
          onChange={handleOrderByChange}
          options={[
            {
              value: "date",
              label: lang === "pt" ? "Data" : "Date",
            },
            {
              value: "views",
              label:
                lang === "pt" ? "Visualizações" : "Views",
            },
          ]}
        />
        <Select
          value={direction}
          onChange={handleDirectionChange}
          options={[
            {
              value: "desc",
              label:
                lang === "pt"
                  ? "Decrescente"
                  : "Descending",
            },
            {
              value: "asc",
              label:
                lang === "pt" ? "Crescente" : "Ascending",
            },
          ]}
        />
        <MultiSelect
          options={allTags}
          selected={selectedTags}
          onChange={handleTagsChange}
          placeholder={
            lang === "pt"
              ? "Todos os Tópicos"
              : "All topics"
          }
        />
      </Modal>
      <div className="flex w-full flex-col gap-3">
        {visibleArticles.length === 0 && (
          <p className="py-8 text-center text-slate-500 dark:text-slate-400">
            {lang === "pt"
              ? "Nenhum artigo encontrado"
              : "No articles found"}
          </p>
        )}
        {visibleArticles.map((post) => (
          <ArticleCard key={post.id} post={post} />
        ))}
      </div>
      <Pagination
        page={page}
        pageCount={pageCount}
        onPageChange={setPage}
      />
    </section>
  )
}
