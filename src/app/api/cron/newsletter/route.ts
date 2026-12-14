import { and, eq, isNull } from "drizzle-orm"
import { NextResponse } from "next/server"

import {
  db,
  articlesTable,
  newsletterSendsTable,
} from "@db"
import { sendArticleIssue } from "@server/newsletter/sendArticleIssue"
import { requireBearer } from "@server/utils/requireBearer"

// Vercel Cron calls this on the schedule in vercel.json, sending
// `Authorization: Bearer $CRON_SECRET` automatically — the same
// secret, set as a Vercel env var, is checked here so no one else can
// trigger a send by hitting this URL directly.
export async function GET(request: Request) {
  const unauthorized = requireBearer(
    request,
    process.env.CRON_SECRET,
  )
  if (unauthorized) return unauthorized

  const unsent = await db
    .select({ path: articlesTable.path })
    .from(articlesTable)
    .leftJoin(
      newsletterSendsTable,
      eq(newsletterSendsTable.articleId, articlesTable.id),
    )
    .where(
      and(
        eq(articlesTable.status, "published"),
        isNull(newsletterSendsTable.id),
      ),
    )

  const results = []
  for (const { path } of unsent) {
    results.push({
      path,
      ...(await sendArticleIssue(path)),
    })
  }

  return NextResponse.json({
    checked: unsent.length,
    results,
  })
}
