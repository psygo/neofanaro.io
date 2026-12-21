import { useRouter } from "next/navigation"

import {
  articleCategories,
  articleCategoryColors,
} from "@styles"

import { ArticleSeries, WithReactChildren } from "@types"

import { useLang } from "@hooks"
import { localizedText } from "@utils"

export function ArticleTitleSection({
  children,
}: WithReactChildren) {
  return (
    <section className="flex flex-col gap-1 font-semibold">
      {children}
    </section>
  )
}

export function ArticleTitle({
  children,
}: WithReactChildren) {
  return (
    <h1 className="mb-0 min-w-0 font-black wrap-break-word">
      {children}
    </h1>
  )
}

type ArticleViewsProps = {
  views: number
  className?: string
}

export function ArticleViews({
  views,
  className = "flex gap-1 text-base font-bold text-slate-600 dark:text-slate-300",
}: ArticleViewsProps) {
  return (
    <h6 className={className}>
      {views} {views === 1 ? "view" : "views"}
    </h6>
  )
}

type ArticleDateProps = {
  date: Date
  className?: string
}

export function ArticleDate({
  date,
  className = "pb-1 text-slate-500 dark:text-slate-400",
}: ArticleDateProps) {
  const lang = useLang()

  const formattedDate = date.toLocaleDateString(
    lang === "pt" ? "pt-BR" : "en-US",
    {
      month: "long",
      day: "numeric",
      year: "numeric",
    },
  )

  return <h6 className={className}>{formattedDate}</h6>
}

type ArticleSeriesLabelProps = {
  series: ArticleSeries
}

export function ArticleSeriesLabel({
  series,
}: ArticleSeriesLabelProps) {
  const lang = useLang()
  const router = useRouter()

  const href =
    lang === "en"
      ? `/articles/series/${series.slug}`
      : `/articles/series/${series.slug}?lang=${lang}`

  return (
    <button
      type="button"
      // Nested inside <ArticleCard>'s own <Link>, so a plain <a>
      // here would be invalid HTML — this intercepts the click
      // before it bubbles up to the card's navigation.
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        router.push(href)
      }}
      className="article-tag neo:rounded-none neo:border-2 neo:border-black neo:bg-slate-200 neo:text-black neo:uppercase neo:dark:border-white neo:dark:bg-slate-800 neo:dark:text-white w-fit cursor-pointer self-start rounded-md border border-gray-300 bg-gray-100 px-1.5 py-0.5 text-xs font-semibold text-gray-700 hover:bg-gray-200 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
    >
      {localizedText(series.titleEn, series.titlePt, lang)}
    </button>
  )
}

type ArticleSeriesLabelsProps = {
  series: ArticleSeries[]
}

export function ArticleSeriesLabels({
  series,
}: ArticleSeriesLabelsProps) {
  if (series.length === 0) return null

  return (
    <div className="flex w-fit flex-wrap gap-2">
      {series.map((s) => (
        <ArticleSeriesLabel key={s.slug} series={s} />
      ))}
    </div>
  )
}

export function ArticleTag({
  children,
}: WithReactChildren) {
  return (
    <span className="article-tag neo:rounded-none neo:border-2 neo:border-black neo:bg-white neo:text-black neo:uppercase neo:dark:border-white neo:dark:bg-slate-950 neo:dark:text-white rounded-2xl border border-gray-300 bg-gray-50 px-2 py-0.5 text-xs font-semibold text-gray-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
      {children}
    </span>
  )
}

type ArticleTagsProps = {
  tags: string[]
}

export function ArticleTags({ tags }: ArticleTagsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag, i) => (
        <ArticleTag key={i}>{tag}</ArticleTag>
      ))}
    </div>
  )
}

export function CategoryDot({ color }: { color: string }) {
  return (
    <span
      aria-hidden
      className="size-2.5 shrink-0 rounded-full"
      style={{ backgroundColor: color }}
    />
  )
}

const categoryLabels = {
  baduk: { en: "Baduk", pt: "Baduk" },
  software: { en: "Software", pt: "Software" },
  other: { en: "Others", pt: "Outros" },
}

export function ArticleCategories({
  tags,
}: ArticleTagsProps) {
  const lang = useLang()

  return (
    <div className="flex flex-wrap gap-x-4 gap-y-1">
      {articleCategories(tags).map((key) => (
        <span
          key={key}
          className="glass:text-(--glass-label) flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300"
        >
          <CategoryDot color={articleCategoryColors[key]} />
          {categoryLabels[key][lang === "pt" ? "pt" : "en"]}
        </span>
      ))}
    </div>
  )
}

type ArticleLangsProps = {
  langs: string[]
}

export function ArticleLangs({ langs }: ArticleLangsProps) {
  return (
    <div className="flex gap-2">
      {langs.map((lang, i) => (
        <ArticleLangFlag key={i} lang={lang} />
      ))}
    </div>
  )
}

type ArticleLangFlagProps = {
  lang: string
}

function ArticleLangFlag({ lang }: ArticleLangFlagProps) {
  return (
    <span
      className={`fi rounded-xl fi-${lang === "pt" ? "br" : "us"}`}
      style={{ width: "20px", height: "20px" }}
    ></span>
  )
}
