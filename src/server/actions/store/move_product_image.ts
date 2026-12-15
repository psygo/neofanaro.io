"use server"

import { requireModerator } from "@server/utils/requireModerator"
import { revalidateProductPaths } from "@server/utils/revalidateProductPaths"
import { moveProductImage } from "@server/utils/productImages"

export async function move_product_image(
  productId: number,
  imageId: number,
  direction: "left" | "right",
): Promise<{ errorCode?: "not_authorized" }> {
  const moderator = await requireModerator()
  if (!moderator) return { errorCode: "not_authorized" }

  await moveProductImage(productId, imageId, direction)

  revalidateProductPaths(productId)
  return {}
}
