"use server"

import { requireModerator } from "@server/utils/requireModerator"
import { revalidateProductPaths } from "@server/utils/revalidateProductPaths"
import { moveProduct } from "@server/utils/products"

export async function move_product(
  productId: number,
  direction: "up" | "down",
): Promise<{ errorCode?: "not_authorized" }> {
  const moderator = await requireModerator()
  if (!moderator) return { errorCode: "not_authorized" }

  await moveProduct(productId, direction)

  revalidateProductPaths(productId)
  return {}
}
