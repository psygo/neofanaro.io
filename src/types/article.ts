import type { Player } from "@server/auth/session"

import { CommentWithAuthor } from "./comment"
import { VoteSummary } from "./vote"

export type ArticleStatus = "published" | "draft" | "hidden"

export type ArticleSeries = {
  slug: string
  titleEn: string
  titlePt: string
}

export type ArticleFromDb = {
  id: number
  path: string
  date: string
  langs: string[]
  titleEn: string
  titlePt: string
  thumbnailSrc: string | null
  descriptionEn: string
  descriptionPt: string
  views: number
  tags: string[]
  status: ArticleStatus
  series: ArticleSeries[]
}

export type ArticleWithVotes = ArticleFromDb & VoteSummary

export type ArticleWithComments = ArticleFromDb & {
  comments: CommentWithAuthor[]
  currentPlayer: Player | null
}

export type ArticleProps = {
  article: ArticleWithComments
}

export type SeriesWithArticles = ArticleSeries & {
  articles: ArticleWithVotes[]
}
