import { asc, eq } from "drizzle-orm"

import { db, productsTable } from "@db"

// Swaps a product with its neighbour in sortOrder. Goes through a
// temporary value because the sortOrder unique index is checked
// per-statement, so writing the swapped values directly would collide
// with the row still holding the target's old value.
export async function moveProduct(
  productId: number,
  direction: "up" | "down",
): Promise<void> {
  const products = await db
    .select({
      id: productsTable.id,
      sortOrder: productsTable.sortOrder,
    })
    .from(productsTable)
    .orderBy(asc(productsTable.sortOrder))

  const index = products.findIndex(
    (product) => product.id === productId,
  )
  const targetIndex =
    direction === "up" ? index - 1 : index + 1
  if (
    index === -1 ||
    targetIndex < 0 ||
    targetIndex >= products.length
  )
    return

  const current = products[index]
  const target = products[targetIndex]

  await db.transaction(async (tx) => {
    await tx
      .update(productsTable)
      .set({ sortOrder: -1 })
      .where(eq(productsTable.id, current.id))
    await tx
      .update(productsTable)
      .set({ sortOrder: current.sortOrder })
      .where(eq(productsTable.id, target.id))
    await tx
      .update(productsTable)
      .set({ sortOrder: target.sortOrder })
      .where(eq(productsTable.id, current.id))
  })
}
