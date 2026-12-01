"use client"

import { SeriesWithArticles } from "@types"

import { useLang } from "@hooks"
import { localizedText } from "@utils"

import { ArticleCard } from "./articleCard"

type SeriesPageProps = {
  series: SeriesWithArticles
}

export function SeriesPage({ series }: SeriesPageProps) {
  const lang = useLang()

  return (
    <section className="flex flex-col gap-6">
      <h1 className="text-center text-3xl font-black">
        {localizedText(
          series.titleEn,
          series.titlePt,
          lang,
        )}
      </h1>
      <div className="flex flex-col gap-3">
        {series.articles.map((post) => (
          <ArticleCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  )
}
