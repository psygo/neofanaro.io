"use server"

import { ProductFromDb } from "@types"

import { db, productsTable } from "@db"
import { getCurrentPlayer } from "@server/auth/session"
import { getImagesByProductIds } from "@server/utils/productImages"

// Unlike get_products (storefront, active only), this lists every
// product regardless of active/inactive for the admin product list.
export async function get_all_products_admin(): Promise<
  ProductFromDb[] | null
> {
  const player = await getCurrentPlayer()
  if (!player?.moderator) return null

  const products = await db.select().from(productsTable)
  const imagesMap = await getImagesByProductIds(
    products.map((product) => product.id),
  )

  return products.map((product) => ({
    ...product,
    images: imagesMap.get(product.id) ?? [],
  })) as ProductFromDb[]
}
