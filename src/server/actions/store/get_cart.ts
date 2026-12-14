"use server"

import { eq } from "drizzle-orm"

import { CartItemWithProduct } from "@types"

import { db, cartItemsTable, productsTable } from "@db"
import { getCurrentPlayer } from "@server/auth/session"
import { getImagesByProductIds } from "@server/utils/productImages"

export async function get_cart(): Promise<
  CartItemWithProduct[]
> {
  const player = await getCurrentPlayer()
  if (!player) return []

  const rows = await db
    .select({
      productId: cartItemsTable.productId,
      quantity: cartItemsTable.quantity,
      product: productsTable,
    })
    .from(cartItemsTable)
    .innerJoin(
      productsTable,
      eq(cartItemsTable.productId, productsTable.id),
    )
    .where(eq(cartItemsTable.playerId, player.id))

  const imagesMap = await getImagesByProductIds(
    rows.map((row) => row.product.id),
  )

  return rows.map((row) => ({
    ...row,
    product: {
      ...row.product,
      images: imagesMap.get(row.product.id) ?? [],
    },
  })) as CartItemWithProduct[]
}
