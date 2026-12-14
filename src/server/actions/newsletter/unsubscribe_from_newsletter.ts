"use server"

import { eq } from "drizzle-orm"

import { db, newsletterSubscribersTable } from "@db"
import { findSubscriberByToken } from "@server/newsletter/subscribers"

export type UnsubscribeState = {
  result?: "unsubscribed" | "invalid_token"
}

export async function unsubscribe_from_newsletter(
  _prevState: UnsubscribeState,
  formData: FormData,
): Promise<UnsubscribeState> {
  const token = String(formData.get("token") || "")

  try {
    const subscriber = await findSubscriberByToken(
      newsletterSubscribersTable.unsubscribeToken,
      token,
    )

    if (!subscriber) return { result: "invalid_token" }

    await db
      .update(newsletterSubscribersTable)
      .set({ status: "unsubscribed" })
      .where(
        eq(newsletterSubscribersTable.id, subscriber.id),
      )

    return { result: "unsubscribed" }
  } catch (e) {
    console.error(
      "Failed to unsubscribe from newsletter:",
      e,
    )
    return { result: "invalid_token" }
  }
}
