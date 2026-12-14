"use server"

import { eq } from "drizzle-orm"

import { db, newsletterSubscribersTable } from "@db"

export type ConfirmSubscriptionResult =
  | "confirmed"
  | "already_confirmed"
  | "invalid_token"

export async function confirm_subscription(
  token: string,
): Promise<ConfirmSubscriptionResult> {
  const [subscriber] = await db
    .select()
    .from(newsletterSubscribersTable)
    .where(
      eq(newsletterSubscribersTable.confirmToken, token),
    )
    .limit(1)

  if (!subscriber) return "invalid_token"
  if (subscriber.status === "confirmed")
    return "already_confirmed"

  await db
    .update(newsletterSubscribersTable)
    .set({ status: "confirmed", confirmedAt: new Date() })
    .where(eq(newsletterSubscribersTable.id, subscriber.id))

  return "confirmed"
}
