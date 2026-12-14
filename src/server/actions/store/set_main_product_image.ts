"use server"

import { revalidatePath } from "next/cache"

import { getCurrentPlayer } from "@server/auth/session"
import { setMainProductImage } from "@server/utils/productImages"

export async function set_main_product_image(
  productId: number,
  imageId: number,
): Promise<{ errorCode?: "not_authorized" }> {
  const player = await getCurrentPlayer()
  if (!player?.moderator)
    return { errorCode: "not_authorized" }

  await setMainProductImage(productId, imageId)

  revalidatePath("/teacher/products")
  revalidatePath(`/teacher/products/${productId}`)
  revalidatePath("/store")
  return {}
}
