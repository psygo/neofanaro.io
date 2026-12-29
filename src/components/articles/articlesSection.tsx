"use client"

import { useEffect, useState } from "react"
import {
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation"

import { get_articles } from "@actions"

import { articleWidthRem, toolbarButton } from "@styles"

import {
  ArticleStatus,
  OrderBy,
  SortDirection,
} from "@types"

import {
  articleMatchesSearch,
  articleStatuses,
  articleStatusesFromParams,
  capitalize,
  defaultArticleStatuses,
  sameArticleStatuses,
} from "@utils"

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

function statusesFromUrl(
  searchParams: URLSearchParams,
  isAdmin: boolean,
) {
  return isAdmin
    ? articleStatusesFromParams(
        searchParams.get("status"),
        searchParams.get("draft"),
      )
    : defaultArticleStatuses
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

type ArticlesSectionProps = {
  isAdmin: boolean
}

type Filters = {
  tags: string[]
  orderBy: OrderBy
  direction: SortDirection
  statuses: ArticleStatus[]
}

export function ArticlesSection({
  isAdmin,
}: ArticlesSectionProps) {
  const lang = useLang()
  const { articles, setArticles, allTags } = useArticles()
  const { siteTheme } = useSiteTheme()
  const [maxWidth, setMaxWidth] = useState<number | null>(
    null,
  )
  const widthLimit = articleWidthRem(siteTheme).limit
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [selectedTags, setSelectedTags] = useState<
    string[]
  >(() => tagsFromUrl(searchParams))
  const [statuses, setStatuses] = useState<ArticleStatus[]>(
    () => statusesFromUrl(searchParams, isAdmin),
  )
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
    const initial: Filters = {
      tags: tagsFromUrl(searchParams),
      orderBy: orderByFromUrl(searchParams),
      direction: directionFromUrl(searchParams),
      statuses,
    }
    if (
      initial.tags.length > 0 ||
      initial.orderBy !== OrderBy.date ||
      initial.direction !== "desc"
    ) {
      refetch(initial, false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function refetch(
    filters: Filters,
    resetPage = true,
  ) {
    const filtered = await get_articles(
      filters.orderBy,
      filters.statuses,
      filters.tags.length > 0 ? filters.tags : undefined,
      filters.direction,
    )
    if (filtered) setArticles(filtered)
    if (resetPage) setPage(1)
  }

  const filters: Filters = {
    tags: selectedTags,
    orderBy,
    direction,
    statuses,
  }

  function handleTagsChange(tags: string[]) {
    setSelectedTags(tags)
    refetch({ ...filters, tags }, false)
    updateParams({
      tags: tags.length > 0 ? tags.join(",") : null,
      page: null,
    })
  }

  function handleStatusesChange(selected: string[]) {
    const next = (
      selected.length > 0
        ? articleStatuses.filter((s) =>
            selected.includes(s),
          )
        : defaultArticleStatuses
    ) as ArticleStatus[]
    setStatuses(next)
    refetch({ ...filters, statuses: next }, false)
    updateParams({
      status: sameArticleStatuses(
        next,
        defaultArticleStatuses,
      )
        ? null
        : next.join(","),
      draft: null,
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
    refetch({ ...filters, orderBy: newOrderBy }, false)
    updateParams({
      orderBy:
        newOrderBy === OrderBy.views ? "views" : null,
      page: null,
    })
  }

  function handleDirectionChange(value: string) {
    const newDirection = value as SortDirection
    setDirection(newDirection)
    refetch({ ...filters, direction: newDirection }, false)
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
            className={`${toolbarButton} cursor-pointer`}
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
            className={`${toolbarButton} not-prose hidden cursor-ew-resize select-none sm:flex`}
            iconSize={16}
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
        {isAdmin && (
          <MultiSelect
            options={articleStatuses}
            selected={
              sameArticleStatuses(
                statuses,
                defaultArticleStatuses,
              )
                ? []
                : statuses
            }
            onChange={handleStatusesChange}
            placeholder="Published"
            formatOption={capitalize}
          />
        )}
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
