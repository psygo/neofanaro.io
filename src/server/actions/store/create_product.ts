"use server"

import { db, productsTable } from "@db"
import { parseProductForm } from "@server/utils/parseProductForm"
import { requireModerator } from "@server/utils/requireModerator"
import { revalidateProductPaths } from "@server/utils/revalidateProductPaths"

export type ProductFormState = {
  errorCode?:
    | "not_authorized"
    | "invalid_fields"
    | "slug_taken"
  productId?: number
}

export async function create_product(
  _prevState: ProductFormState,
  formData: FormData,
): Promise<ProductFormState> {
  const moderator = await requireModerator()
  if (!moderator) return { errorCode: "not_authorized" }

  const fields = parseProductForm(formData)
  if (!fields) return { errorCode: "invalid_fields" }

  try {
    const [product] = await db
      .insert(productsTable)
      .values(fields)
      .returning()

    revalidateProductPaths(product.id, fields.slug)
    return { productId: product.id }
  } catch {
    // The only realistic failure here is the slug's unique constraint.
    return { errorCode: "slug_taken" }
  }
}
