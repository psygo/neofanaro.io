"use server"

import { asc } from "drizzle-orm"

import { ProductFromDb } from "@types"

import { db, productsTable } from "@db"
import { getImagesByProductIds } from "@server/utils/productImages"
import { requireModerator } from "@server/utils/requireModerator"

// Unlike get_products (storefront, active only), this lists every
// product regardless of active/inactive for the admin product list.
export async function get_all_products_admin(): Promise<
  ProductFromDb[] | null
> {
  const moderator = await requireModerator()
  if (!moderator) return null

  const products = await db
    .select()
    .from(productsTable)
    .orderBy(asc(productsTable.sortOrder))
  const imagesMap = await getImagesByProductIds(
    products.map((product) => product.id),
  )

  return products.map((product) => ({
    ...product,
    images: imagesMap.get(product.id) ?? [],
  })) as ProductFromDb[]
}
