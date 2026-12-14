"use server"

import { eq } from "drizzle-orm"

import { ProductFromDb } from "@types"

import { db, productsTable } from "@db"
import { getImagesByProductIds } from "@server/utils/productImages"
import { requireModerator } from "@server/utils/requireModerator"

export async function get_product_by_id_admin(
  productId: number,
): Promise<ProductFromDb | null> {
  const moderator = await requireModerator()
  if (!moderator) return null

  const [product] = await db
    .select()
    .from(productsTable)
    .where(eq(productsTable.id, productId))
    .limit(1)

  if (!product) return null

  const imagesMap = await getImagesByProductIds([
    product.id,
  ])

  return {
    ...product,
    images: imagesMap.get(product.id) ?? [],
  } as ProductFromDb
}
