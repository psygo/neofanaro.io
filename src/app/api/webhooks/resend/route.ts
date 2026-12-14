import { NextResponse } from "next/server"

import { db, newsletterEmailEventsTable } from "@db"
import { resend } from "@server/newsletter/resend"

export async function POST(request: Request) {
  const payload = await request.text()

  let event: {
    type: string
    data: { email_id: string; to: string[] }
  }
  try {
    event = resend.webhooks.verify({
      payload,
      headers: {
        id: request.headers.get("svix-id") ?? "",
        timestamp:
          request.headers.get("svix-timestamp") ?? "",
        signature:
          request.headers.get("svix-signature") ?? "",
      },
      webhookSecret: process.env.RESEND_WEBHOOK_SECRET!,
    }) as typeof event
  } catch {
    return NextResponse.json(
      { error: "Invalid signature" },
      { status: 400 },
    )
  }

  // Only "email.*" events carry an email_id/to shape — ignore anything
  // else (contact, domain, inbox events) this endpoint isn't set up for.
  if (event.type.startsWith("email.")) {
    await db.insert(newsletterEmailEventsTable).values({
      resendEmailId: event.data.email_id,
      type: event.type.replace("email.", ""),
      recipient: event.data.to?.[0],
    })
  }

  return NextResponse.json({ received: true })
}
