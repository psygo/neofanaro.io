"use server"

import { eq, max } from "drizzle-orm"

import { db, productImagesTable } from "@db"
import { requireModerator } from "@server/utils/requireModerator"
import { revalidateProductPaths } from "@server/utils/revalidateProductPaths"

export async function add_product_image(
  productId: number,
  src: string,
  alt: string,
): Promise<{ errorCode?: "not_authorized" }> {
  const moderator = await requireModerator()
  if (!moderator) return { errorCode: "not_authorized" }

  const [{ maxSortOrder }] = await db
    .select({
      maxSortOrder: max(productImagesTable.sortOrder),
    })
    .from(productImagesTable)
    .where(eq(productImagesTable.productId, productId))

  const [existingAny] = await db
    .select({ id: productImagesTable.id })
    .from(productImagesTable)
    .where(eq(productImagesTable.productId, productId))
    .limit(1)

  await db.insert(productImagesTable).values({
    productId,
    src,
    alt,
    sortOrder: (maxSortOrder ?? -1) + 1,
    // The first image a product gets becomes its main/thumbnail
    // automatically — otherwise it'd show the placeholder forever
    // until someone remembers to flip the toggle.
    isMain: !existingAny,
  })

  revalidateProductPaths(productId)
  return {}
}
