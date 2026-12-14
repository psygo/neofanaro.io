import { asc, desc, eq, inArray } from "drizzle-orm"

import { ProductImage } from "@types"

import { db, productImagesTable } from "@db"

export async function getImagesByProductIds(
  productIds: number[],
): Promise<Map<number, ProductImage[]>> {
  const map = new Map<number, ProductImage[]>()
  if (productIds.length === 0) return map

  const rows = await db
    .select()
    .from(productImagesTable)
    .where(
      inArray(productImagesTable.productId, productIds),
    )
    // Main image first, then by its own explicit order.
    .orderBy(
      desc(productImagesTable.isMain),
      asc(productImagesTable.sortOrder),
    )

  for (const row of rows) {
    const images = map.get(row.productId) ?? []
    images.push(row)
    map.set(row.productId, images)
  }

  return map
}

// The one "this is the thumbnail" image per product is enforced here,
// not as a DB constraint — unsetting the old one and setting the new
// one in a transaction keeps that invariant without a partial unique
// index.
export async function setMainProductImage(
  productId: number,
  imageId: number,
): Promise<void> {
  await db.transaction(async (tx) => {
    await tx
      .update(productImagesTable)
      .set({ isMain: false })
      .where(eq(productImagesTable.productId, productId))
    await tx
      .update(productImagesTable)
      .set({ isMain: true })
      .where(eq(productImagesTable.id, imageId))
  })
}
