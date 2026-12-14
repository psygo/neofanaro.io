"use server"

import { eq } from "drizzle-orm"

import { ProductFromDb } from "@types"

import { db, productsTable } from "@db"
import { getImagesByProductIds } from "@server/utils/productImages"

export async function get_product_by_slug(
  slug: string,
): Promise<ProductFromDb | undefined> {
  const [product] = await db
    .select()
    .from(productsTable)
    .where(eq(productsTable.slug, slug))
    .limit(1)

  if (!product) return undefined

  const imagesMap = await getImagesByProductIds([
    product.id,
  ])

  return {
    ...product,
    images: imagesMap.get(product.id) ?? [],
  } as ProductFromDb
}
