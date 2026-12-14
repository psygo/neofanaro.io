import { eq } from "drizzle-orm"
import { NextResponse } from "next/server"

import { db, articlesTable } from "@db"
import { sendIssueEmail } from "@server/newsletter/emails"
import { requireBearer } from "@server/utils/requireBearer"

// Sends a one-off preview of an article's newsletter email to a single
// address, regardless of the article's status — doesn't touch
// newsletter_sends, so it never blocks the real send once the article
// is actually published.
export async function POST(request: Request) {
  const unauthorized = requireBearer(
    request,
    process.env.NEWSLETTER_SEND_SECRET,
  )
  if (unauthorized) return unauthorized

  const { slug, to, lang } = await request.json()
  if (!slug || !to) {
    return NextResponse.json(
      { error: "Missing slug or to" },
      { status: 400 },
    )
  }

  const [article] = await db
    .select()
    .from(articlesTable)
    .where(eq(articlesTable.path, slug))
    .limit(1)

  if (!article) {
    return NextResponse.json(
      { error: `No article found for path "${slug}"` },
      { status: 404 },
    )
  }

  try {
    await sendIssueEmail(
      to,
      "test-unsubscribe-token",
      lang ?? "en",
      article,
    )
  } catch (e) {
    console.error("send-test failed:", e)
    return NextResponse.json(
      { error: "Send failed" },
      { status: 500 },
    )
  }

  return NextResponse.json({ status: "sent" })
}
