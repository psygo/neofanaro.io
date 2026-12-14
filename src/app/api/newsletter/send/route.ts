import { NextResponse } from "next/server"

import { sendArticleIssue } from "@server/newsletter/sendArticleIssue"

export async function POST(request: Request) {
  const authHeader = request.headers.get("authorization")
  if (
    authHeader !==
    `Bearer ${process.env.NEWSLETTER_SEND_SECRET}`
  ) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 },
    )
  }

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
