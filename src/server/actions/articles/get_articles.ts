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
  ArticleStatus,
  ArticleWithVotes,
  OrderBy,
  SortDirection,
} from "@types"

import { defaultArticleStatuses } from "@utils"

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
  statuses: ArticleStatus[] = ["published"],
  tags?: string[],
  direction: SortDirection = "desc",
): Promise<ArticleWithVotes[] | undefined> {
  try {
    // Drafts are open to anyone through the URL; a hidden article
    // is listed only for a moderator.
    const player = await getCurrentPlayer()
    const visible = player?.moderator
      ? statuses
      : statuses.filter((status) => status !== "hidden")
    const allowedStatuses =
      visible.length > 0 ? visible : defaultArticleStatuses
    const draftCondition = inArray(
      articlesTable.status,
      allowedStatuses,
    )

    const tagCondition =
      tags && tags.length > 0
        ? sql`${articlesTable.tags}::jsonb @> ${JSON.stringify(tags)}::jsonb`
        : undefined

    const condition = tagCondition
      ? and(draftCondition, tagCondition)
      : draftCondition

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
