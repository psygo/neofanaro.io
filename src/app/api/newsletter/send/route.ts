import { NextResponse } from "next/server"

import { sendArticleIssue } from "@server/newsletter/sendArticleIssue"
import { requireBearer } from "@server/utils/requireBearer"

export async function POST(request: Request) {
  const unauthorized = requireBearer(
    request,
    process.env.NEWSLETTER_SEND_SECRET,
  )
  if (unauthorized) return unauthorized

  const { slug } = await request.json()
  if (!slug) {
    return NextResponse.json(
      { error: "Missing slug" },
      { status: 400 },
    )
  }

  const result = await sendArticleIssue(slug)
  return NextResponse.json(result)
}
