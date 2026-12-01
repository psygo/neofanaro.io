import { eq, inArray } from "drizzle-orm"

import { ArticleSeries } from "@types"

import {
  db,
  articleSeriesArticlesTable,
  seriesTable,
} from "@db"

export async function getSeriesByArticleIds(
  articleIds: number[],
): Promise<Map<number, ArticleSeries[]>> {
  const map = new Map<number, ArticleSeries[]>()
  if (articleIds.length === 0) return map

  const rows = await db
    .select({
      articleId: articleSeriesArticlesTable.articleId,
      slug: seriesTable.slug,
      titleEn: seriesTable.titleEn,
      titlePt: seriesTable.titlePt,
    })
    .from(articleSeriesArticlesTable)
    .innerJoin(
      seriesTable,
      eq(
        articleSeriesArticlesTable.seriesId,
        seriesTable.id,
      ),
    )
    .where(
      inArray(
        articleSeriesArticlesTable.articleId,
        articleIds,
      ),
    )

  for (const row of rows) {
    const series = map.get(row.articleId) ?? []
    series.push({
      slug: row.slug,
      titleEn: row.titleEn,
      titlePt: row.titlePt,
    })
    map.set(row.articleId, series)
  }

  return map
}
