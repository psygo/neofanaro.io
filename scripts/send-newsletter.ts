// Sends a published article as a newsletter issue to every confirmed
// subscriber. Usage:
//   npx tsx scripts/send-newsletter.ts <slug>

import { eq } from "drizzle-orm"

import {
  db,
  articlesTable,
  newsletterSendsTable,
  newsletterSubscribersTable,
} from "@db"
import { sendIssueEmail } from "@server/newsletter/emails"

const [slug] = process.argv.slice(2)

if (!slug) {
  console.error(
    "Usage: npx tsx scripts/send-newsletter.ts <slug>",
  )
  process.exit(1)
}

async function main() {
  const [article] = await db
    .select()
    .from(articlesTable)
    .where(eq(articlesTable.path, slug))
    .limit(1)

  if (!article) {
    console.error(`No article found for path "${slug}".`)
    process.exit(1)
  }
  if (article.status !== "published") {
    console.error(
      `"${slug}" isn't published yet (status: ${article.status}).`,
    )
    process.exit(1)
  }

  const [alreadySent] = await db
    .select({ id: newsletterSendsTable.id })
    .from(newsletterSendsTable)
    .where(eq(newsletterSendsTable.articleId, article.id))
    .limit(1)

  if (alreadySent) {
    console.error(
      `"${slug}" was already sent as a newsletter issue.`,
    )
    process.exit(1)
  }

  const subscribers = await db
    .select()
    .from(newsletterSubscribersTable)
    .where(
      eq(newsletterSubscribersTable.status, "confirmed"),
    )

  console.log(
    `Sending "${article.titleEn}" to ${subscribers.length} subscriber(s)...`,
  )

  let sent = 0
  for (const subscriber of subscribers) {
    try {
      await sendIssueEmail(
        subscriber.email,
        subscriber.unsubscribeToken,
        subscriber.lang,
        article,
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

  console.log(
    `Done. Sent to ${sent}/${subscribers.length} subscriber(s).`,
  )
}

main()
