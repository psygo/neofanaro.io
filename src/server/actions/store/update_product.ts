"use server"

import { eq } from "drizzle-orm"

import { db, productsTable } from "@db"
import { parseProductForm } from "@server/utils/parseProductForm"
import { requireModerator } from "@server/utils/requireModerator"
import { revalidateProductPaths } from "@server/utils/revalidateProductPaths"

import { ProductFormState } from "./create_product"

export async function update_product(
  productId: number,
  _prevState: ProductFormState,
  formData: FormData,
): Promise<ProductFormState> {
  const moderator = await requireModerator()
  if (!moderator) return { errorCode: "not_authorized" }

  const fields = parseProductForm(formData)
  if (!fields) return { errorCode: "invalid_fields" }

  try {
    await db
      .update(productsTable)
      .set(fields)
      .where(eq(productsTable.id, productId))

    revalidateProductPaths(productId, fields.slug)
    return { productId }
  } catch {
    return { errorCode: "slug_taken" }
  }
}
