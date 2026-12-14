"use server"

import { requireModerator } from "@server/utils/requireModerator"
import { revalidateProductPaths } from "@server/utils/revalidateProductPaths"
import { setMainProductImage } from "@server/utils/productImages"

export async function set_main_product_image(
  productId: number,
  imageId: number,
): Promise<{ errorCode?: "not_authorized" }> {
  const moderator = await requireModerator()
  if (!moderator) return { errorCode: "not_authorized" }

  await setMainProductImage(productId, imageId)

  revalidateProductPaths(productId)
  return {}
}
