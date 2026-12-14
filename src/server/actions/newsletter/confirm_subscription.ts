"use server"

import { eq } from "drizzle-orm"

import { db, newsletterSubscribersTable } from "@db"
import { findSubscriberByToken } from "@server/newsletter/subscribers"

export type ConfirmSubscriptionResult =
  | "confirmed"
  | "already_confirmed"
  | "invalid_token"

export async function confirm_subscription(
  token: string,
): Promise<ConfirmSubscriptionResult> {
  try {
    const subscriber = await findSubscriberByToken(
      newsletterSubscribersTable.confirmToken,
      token,
    )

    if (!subscriber) return "invalid_token"
    if (subscriber.status === "confirmed")
      return "already_confirmed"

    await db
      .update(newsletterSubscribersTable)
      .set({ status: "confirmed", confirmedAt: new Date() })
      .where(
        eq(newsletterSubscribersTable.id, subscriber.id),
      )

    return "confirmed"
  } catch (e) {
    console.error(
      "Failed to confirm newsletter subscription:",
      e,
    )
    return "invalid_token"
  }
}
