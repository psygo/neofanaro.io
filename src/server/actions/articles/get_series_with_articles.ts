"use server"

import { and, desc, eq, inArray, sql } from "drizzle-orm"

import {
  ArticleWithVotes,
  SeriesWithArticles,
} from "@types"

import { getCurrentPlayer } from "@server/auth/session"
import { getSeriesByArticleIds } from "@server/utils/articleSeries"
import {
  db,
  articlesTable,
  articleSeriesArticlesTable,
  articleVotesTable,
  seriesTable,
} from "@db"

export async function get_series_with_articles(
  slug: string,
): Promise<SeriesWithArticles | undefined> {
  try {
    const [series] = await db
      .select()
      .from(seriesTable)
      .where(eq(seriesTable.slug, slug))
      .limit(1)

    if (!series) return undefined

    const memberships = await db
      .select({
        articleId: articleSeriesArticlesTable.articleId,
      })
      .from(articleSeriesArticlesTable)
      .where(
        eq(articleSeriesArticlesTable.seriesId, series.id),
      )

    const articleIds = memberships.map((m) => m.articleId)
    if (articleIds.length === 0) {
      return {
        slug: series.slug,
        titleEn: series.titleEn,
        titlePt: series.titlePt,
        articles: [],
      }
    }

    const player = await getCurrentPlayer()

    const upvotes =
      sql<number>`count(*) filter (where ${articleVotesTable.value} = 1)`.mapWith(
        Number,
      )
    const downvotes =
      sql<number>`count(*) filter (where ${articleVotesTable.value} = -1)`.mapWith(
        Number,
      )
    const myVote =
      sql<number>`coalesce(max(${articleVotesTable.value}) filter (where ${articleVotesTable.playerId} = ${player?.id ?? -1}), 0)`.mapWith(
        Number,
      )

    const articles = await db
      .select({
        id: articlesTable.id,
        path: articlesTable.path,
        date: articlesTable.date,
        langs: articlesTable.langs,
        titleEn: articlesTable.titleEn,
        titlePt: articlesTable.titlePt,
        thumbnailSrc: articlesTable.thumbnailSrc,
        descriptionEn: articlesTable.descriptionEn,
        descriptionPt: articlesTable.descriptionPt,
        views: articlesTable.views,
        tags: articlesTable.tags,
        status: articlesTable.status,
        upvotes,
        downvotes,
        myVote,
      })
      .from(articlesTable)
      .leftJoin(
        articleVotesTable,
        eq(articleVotesTable.articleId, articlesTable.id),
      )
      .where(
        and(
          inArray(articlesTable.id, articleIds),
          eq(articlesTable.status, "published"),
        ),
      )
      .groupBy(articlesTable.id)
      .orderBy(desc(articlesTable.date))

    const seriesMap = await getSeriesByArticleIds(
      articles.map((article) => article.id),
    )

    return {
      slug: series.slug,
      titleEn: series.titleEn,
      titlePt: series.titlePt,
      articles: articles.map((article) => ({
        ...article,
        series: seriesMap.get(article.id) ?? [],
      })) as ArticleWithVotes[],
    }
  } catch (e) {
    console.error(e)
  }
}
