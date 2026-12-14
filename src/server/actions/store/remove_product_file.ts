"use server"

import { eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import { del } from "@vercel/blob"

import { db, productsTable } from "@db"
import { getCurrentPlayer } from "@server/auth/session"

export async function remove_product_file(
  productId: number,
): Promise<{ errorCode?: "not_authorized" }> {
  const player = await getCurrentPlayer()
  if (!player?.moderator)
    return { errorCode: "not_authorized" }

  const [existing] = await db
    .select({ fileBlobUrl: productsTable.fileBlobUrl })
    .from(productsTable)
    .where(eq(productsTable.id, productId))
    .limit(1)

  await db
    .update(productsTable)
    .set({ fileBlobUrl: null, fileName: null })
    .where(eq(productsTable.id, productId))

  if (existing?.fileBlobUrl) {
    await del(existing.fileBlobUrl).catch(() => {})
  }

  revalidatePath("/teacher/products")
  revalidatePath(`/teacher/products/${productId}`)
  return {}
}
