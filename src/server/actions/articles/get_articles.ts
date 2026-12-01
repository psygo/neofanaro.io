"use server"

import { and, asc, desc, eq, sql } from "drizzle-orm"

import {
  ArticleFromDb,
  ArticleWithVotes,
  OrderBy,
  SortDirection,
} from "@types"

import { getCurrentPlayer } from "@server/auth/session"
import {
  db,
  articlesTable,
  articleVotesTable,
  seriesTable,
} from "@db"

export async function get_article(path: string) {
  try {
    const rows = await db
      .select({
        article: articlesTable,
        series: seriesTable,
      })
      .from(articlesTable)
      .leftJoin(
        seriesTable,
        eq(articlesTable.seriesId, seriesTable.id),
      )
      .where(eq(articlesTable.path, path))
      .limit(1)

    const row = rows.first()
    if (!row) return undefined

    return {
      ...row.article,
      series: row.series,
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
    const draftCondition =
      includeDrafts === "only"
        ? eq(articlesTable.draft, true)
        : includeDrafts
          ? undefined
          : eq(articlesTable.draft, false)

    const tagCondition =
      tags && tags.length > 0
        ? sql`${articlesTable.tags}::jsonb @> ${JSON.stringify(tags)}::jsonb`
        : undefined

    const condition =
      draftCondition && tagCondition
        ? and(draftCondition, tagCondition)
        : (draftCondition ?? tagCondition)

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
        draft: articlesTable.draft,
        series: {
          slug: seriesTable.slug,
          titleEn: seriesTable.titleEn,
          titlePt: seriesTable.titlePt,
        },
        upvotes,
        downvotes,
        myVote,
      })
      .from(articlesTable)
      .leftJoin(
        articleVotesTable,
        eq(articleVotesTable.articleId, articlesTable.id),
      )
      .leftJoin(
        seriesTable,
        eq(articlesTable.seriesId, seriesTable.id),
      )
      .where(condition)
      .groupBy(articlesTable.id, seriesTable.id)
      .orderBy(
        direction === "asc"
          ? asc(sortColumn)
          : desc(sortColumn),
      )

    return articles as ArticleWithVotes[]
  } catch (e) {
    console.error(e)
  }
}
