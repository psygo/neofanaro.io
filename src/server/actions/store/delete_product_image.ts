"use server"

import { eq } from "drizzle-orm"
import { del } from "@vercel/blob"

import { db, productImagesTable } from "@db"
import { requireModerator } from "@server/utils/requireModerator"
import { revalidateProductPaths } from "@server/utils/revalidateProductPaths"

export async function delete_product_image(
  productId: number,
  imageId: number,
): Promise<{ errorCode?: "not_authorized" }> {
  const moderator = await requireModerator()
  if (!moderator) return { errorCode: "not_authorized" }

  const [image] = await db
    .select({ src: productImagesTable.src })
    .from(productImagesTable)
    .where(eq(productImagesTable.id, imageId))
    .limit(1)

  await db
    .delete(productImagesTable)
    .where(eq(productImagesTable.id, imageId))

  // Only Blob-hosted images (uploaded via the admin UI) need cleanup —
  // ones added through scripts/add-product-image.ts live under
  // public/ and aren't ours to delete here.
  if (image?.src.includes("blob.vercel-storage.com")) {
    await del(image.src).catch(() => {})
  }

  revalidateProductPaths(productId)
  return {}
}
