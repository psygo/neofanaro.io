"use server"

import crypto from "node:crypto"

import { eq } from "drizzle-orm"

import { db, newsletterSubscribersTable } from "@db"
import { sendConfirmationEmail } from "@server/newsletter/emails"

export type SubscribeToNewsletterState = {
  errorCode?: "invalid_email" | "server_error"
  success?: boolean
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function subscribe_to_newsletter(
  _prevState: SubscribeToNewsletterState,
  formData: FormData,
): Promise<SubscribeToNewsletterState> {
  const email = String(formData.get("email") || "")
    .trim()
    .toLowerCase()
  const lang = String(formData.get("lang") || "en")

  if (!EMAIL_PATTERN.test(email)) {
    return { errorCode: "invalid_email" }
  }

  let confirmToken: string

  try {
    const [existing] = await db
      .select()
      .from(newsletterSubscribersTable)
      .where(eq(newsletterSubscribersTable.email, email))
      .limit(1)

    // Already confirmed — report success without re-sending anything, so
    // this can't be used to spam an existing subscriber's inbox.
    if (existing?.status === "confirmed") {
      return { success: true }
    }

    confirmToken = crypto
      .randomBytes(32)
      .toString("base64url")

    if (existing) {
      await db
        .update(newsletterSubscribersTable)
        .set({ confirmToken, lang, status: "pending" })
        .where(
          eq(newsletterSubscribersTable.id, existing.id),
        )
    } else {
      const unsubscribeToken = crypto
        .randomBytes(32)
        .toString("base64url")
      await db.insert(newsletterSubscribersTable).values({
        email,
        lang,
        confirmToken,
        unsubscribeToken,
      })
    }
  } catch (e) {
    console.error(
      "Failed to save newsletter subscriber:",
      e,
    )
    return { errorCode: "server_error" }
  }

  // The subscriber row is saved either way — if Resend is down or
  // misconfigured, don't fail the signup itself, just log it so it can
  // be noticed and the confirmation resent by hand.
  try {
    await sendConfirmationEmail(email, confirmToken, lang)
  } catch (e) {
    console.error(
      `Failed to send newsletter confirmation to ${email}:`,
      e,
    )
  }

  return { success: true }
}
