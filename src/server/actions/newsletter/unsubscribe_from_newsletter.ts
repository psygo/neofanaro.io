"use server"

import { eq } from "drizzle-orm"

import { db, newsletterSubscribersTable } from "@db"

export type UnsubscribeState = {
  result?: "unsubscribed" | "invalid_token"
}

export async function unsubscribe_from_newsletter(
  _prevState: UnsubscribeState,
  formData: FormData,
): Promise<UnsubscribeState> {
  const token = String(formData.get("token") || "")

  const [subscriber] = await db
    .select()
    .from(newsletterSubscribersTable)
    .where(
      eq(
        newsletterSubscribersTable.unsubscribeToken,
        token,
      ),
    )
    .limit(1)

  if (!subscriber) return { result: "invalid_token" }

  await db
    .update(newsletterSubscribersTable)
    .set({ status: "unsubscribed" })
    .where(eq(newsletterSubscribersTable.id, subscriber.id))

  return { result: "unsubscribed" }
}
