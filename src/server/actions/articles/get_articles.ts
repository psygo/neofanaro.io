"use server"

import {
  and,
  asc,
  desc,
  eq,
  inArray,
  sql,
} from "drizzle-orm"

import {
  ArticleFromDb,
  ArticleWithVotes,
  OrderBy,
  SortDirection,
} from "@types"

import { getCurrentPlayer } from "@server/auth/session"
import { getSeriesByArticleIds } from "@server/utils/articleSeries"
import { db, articlesTable, articleVotesTable } from "@db"

export async function get_article(path: string) {
  try {
    const rows = await db
      .select()
      .from(articlesTable)
      .where(eq(articlesTable.path, path))
      .limit(1)

    const article = rows.first()
    if (!article) return undefined

    const seriesMap = await getSeriesByArticleIds([
      article.id,
    ])

    return {
      ...article,
      series: seriesMap.get(article.id) ?? [],
    } as ArticleFromDb
  } catch (e) {
    console.error(e)
  }
}

export async function get_articles(
  orderBy: OrderBy = OrderBy.date,
  includeDrafts: boolean | "only" = false,
  tags?: string[],
  direction: SortDirection = "desc",
): Promise<ArticleWithVotes[] | undefined> {
  try {
    // "hidden" articles never show up in a listing, regardless of
    // includeDrafts — they're only reachable by someone visiting their
    // path directly.
    const draftCondition =
      includeDrafts === "only"
        ? eq(articlesTable.status, "draft")
        : includeDrafts
          ? inArray(articlesTable.status, [
              "published",
              "draft",
            ])
          : eq(articlesTable.status, "published")

    const tagCondition =
      tags && tags.length > 0
        ? sql`${articlesTable.tags}::jsonb @> ${JSON.stringify(tags)}::jsonb`
        : undefined

    const condition = tagCondition
      ? and(draftCondition, tagCondition)
      : draftCondition

    const player = await getCurrentPlayer()

    const sortColumn =
      orderBy === OrderBy.date
        ? articlesTable.date
        : articlesTable.views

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
      .where(condition)
      .groupBy(articlesTable.id)
      .orderBy(
        direction === "asc"
          ? asc(sortColumn)
          : desc(sortColumn),
      )

    const seriesMap = await getSeriesByArticleIds(
      articles.map((article) => article.id),
    )

    return articles.map((article) => ({
      ...article,
      series: seriesMap.get(article.id) ?? [],
    })) as ArticleWithVotes[]
  } catch (e) {
    console.error(e)
  }
}
