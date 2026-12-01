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

  return (
    <p className="text-xs font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400">
      {localizedText(series.titleEn, series.titlePt, lang)}
    </p>
  )
}

export function ArticleTag({
  children,
}: WithReactChildren) {
  return (
    <span className="neo:rounded-none neo:border-2 neo:border-black neo:bg-white neo:text-black neo:uppercase neo:dark:border-white neo:dark:bg-slate-950 neo:dark:text-white rounded-2xl border border-gray-300 bg-gray-50 px-2 py-0.5 text-xs font-semibold text-gray-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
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
