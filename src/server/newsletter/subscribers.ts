import { eq } from "drizzle-orm"

import { db, newsletterSubscribersTable } from "@db"

type TokenColumn =
  | typeof newsletterSubscribersTable.confirmToken
  | typeof newsletterSubscribersTable.unsubscribeToken

export async function findSubscriberByToken(
  column: TokenColumn,
  token: string,
) {
  const [subscriber] = await db
    .select()
    .from(newsletterSubscribersTable)
    .where(eq(column, token))
    .limit(1)

  return subscriber
}
