import { eq } from "drizzle-orm"

import { ArticleWithComments } from "@types"

import {
  db,
  articlesTable,
  newsletterSendsTable,
  newsletterSubscribersTable,
} from "@db"

import { sendIssueEmail } from "./emails"

export type SendArticleIssueResult =
  | { status: "sent"; sent: number; total: number }
  | { status: "not_found" }
  | { status: "not_published" }
  | { status: "already_sent" }

// Sends a published article as a newsletter issue to every confirmed
// subscriber, exactly once. Rendering the article's own content (see
// emails.ts/articleContentHtml.tsx) requires the real Next.js module
// graph, so this only runs from actual app code (a route handler) —
// never from a bare script, which is why scripts/send-newsletter.ts
// calls this over HTTP instead of importing it directly.
export async function sendArticleIssue(
  slug: string,
): Promise<SendArticleIssueResult> {
  const [article] = await db
    .select()
    .from(articlesTable)
    .where(eq(articlesTable.path, slug))
    .limit(1)

  if (!article) return { status: "not_found" }
  if (article.status !== "published")
    return { status: "not_published" }

  const [alreadySent] = await db
    .select({ id: newsletterSendsTable.id })
    .from(newsletterSendsTable)
    .where(eq(newsletterSendsTable.articleId, article.id))
    .limit(1)

  if (alreadySent) return { status: "already_sent" }

  const subscribers = await db
    .select()
    .from(newsletterSubscribersTable)
    .where(
      eq(newsletterSubscribersTable.status, "confirmed"),
    )

  const articleForEmail = {
    ...article,
    series: [],
    comments: [],
    currentPlayer: null,
  } as ArticleWithComments

  let sent = 0
  for (const subscriber of subscribers) {
    try {
      await sendIssueEmail(
        subscriber.email,
        subscriber.unsubscribeToken,
        subscriber.lang,
        articleForEmail,
      )
      sent++
    } catch (e) {
      console.error(
        `Failed to email ${subscriber.email}:`,
        e,
      )
    }
  }

  await db.insert(newsletterSendsTable).values({
    articleId: article.id,
    recipientCount: sent,
  })

  return { status: "sent", sent, total: subscribers.length }
}
