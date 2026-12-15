"use server"

import { asc, eq } from "drizzle-orm"

import { ProductFromDb } from "@types"

import { db, productsTable } from "@db"
import { getImagesByProductIds } from "@server/utils/productImages"

export async function get_products(): Promise<
  ProductFromDb[]
> {
  const products = await db
    .select()
    .from(productsTable)
    .where(eq(productsTable.active, true))
    .orderBy(asc(productsTable.sortOrder))

  const imagesMap = await getImagesByProductIds(
    products.map((product) => product.id),
  )

  return products.map((product) => ({
    ...product,
    images: imagesMap.get(product.id) ?? [],
  })) as ProductFromDb[]
}
