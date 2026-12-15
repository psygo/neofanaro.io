import { asc, eq, inArray } from "drizzle-orm"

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
    .orderBy(asc(productImagesTable.sortOrder))

  for (const row of rows) {
    const images = map.get(row.productId) ?? []
    images.push(row)
    map.set(row.productId, images)
  }

  return map
}

// Swaps an image with its neighbour in sortOrder. Goes through a
// temporary value because the (productId, sortOrder) unique index is
// checked per-statement, so writing the swapped values directly would
// collide with the row still holding the target's old value.
export async function moveProductImage(
  productId: number,
  imageId: number,
  direction: "left" | "right",
): Promise<void> {
  const images = await db
    .select()
    .from(productImagesTable)
    .where(eq(productImagesTable.productId, productId))
    .orderBy(asc(productImagesTable.sortOrder))

  const index = images.findIndex(
    (image) => image.id === imageId,
  )
  const targetIndex =
    direction === "left" ? index - 1 : index + 1
  if (
    index === -1 ||
    targetIndex < 0 ||
    targetIndex >= images.length
  )
    return

  const current = images[index]
  const target = images[targetIndex]

  await db.transaction(async (tx) => {
    await tx
      .update(productImagesTable)
      .set({ sortOrder: -1 })
      .where(eq(productImagesTable.id, current.id))
    await tx
      .update(productImagesTable)
      .set({ sortOrder: current.sortOrder })
      .where(eq(productImagesTable.id, target.id))
    await tx
      .update(productImagesTable)
      .set({ sortOrder: target.sortOrder })
      .where(eq(productImagesTable.id, current.id))
  })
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
