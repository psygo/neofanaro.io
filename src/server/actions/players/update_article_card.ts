"use server"

import { eq } from "drizzle-orm"

import { db, players } from "@db"
import { getCurrentPlayer } from "@server/auth/session"

export async function update_article_card(
  articleCard: boolean,
) {
  const player = await getCurrentPlayer()
  if (!player)
    return { errorCode: "not_signed_in" as const }

  await db
    .update(players)
    .set({ articleCard })
    .where(eq(players.id, player.id))

  return {}
}
