"use server"

import { revalidatePath } from "next/cache"

import { db, productsTable } from "@db"
import { getCurrentPlayer } from "@server/auth/session"

export type ProductFormState = {
  errorCode?:
    | "not_authorized"
    | "invalid_fields"
    | "slug_taken"
  productId?: number
}

function parseTags(raw: FormData): string[] {
  return String(raw.get("tags") || "")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean)
}

export async function create_product(
  _prevState: ProductFormState,
  formData: FormData,
): Promise<ProductFormState> {
  const player = await getCurrentPlayer()
  if (!player?.moderator) {
    return { errorCode: "not_authorized" }
  }

  const slug = String(formData.get("slug") || "").trim()
  const titleEn = String(
    formData.get("titleEn") || "",
  ).trim()
  const titlePt = String(
    formData.get("titlePt") || "",
  ).trim()
  const descriptionEn = String(
    formData.get("descriptionEn") || "",
  ).trim()
  const descriptionPt = String(
    formData.get("descriptionPt") || "",
  ).trim()
  const priceDollars = Number(
    formData.get("priceDollars") || 0,
  )
  const active = formData.get("active") === "on"

  if (
    !slug ||
    !titleEn ||
    !titlePt ||
    !descriptionEn ||
    !descriptionPt ||
    !Number.isFinite(priceDollars) ||
    priceDollars <= 0
  ) {
    return { errorCode: "invalid_fields" }
  }

  try {
    const [product] = await db
      .insert(productsTable)
      .values({
        slug,
        titleEn,
        titlePt,
        descriptionEn,
        descriptionPt,
        priceCents: Math.round(priceDollars * 100),
        tags: parseTags(formData),
        active,
      })
      .returning()

    revalidatePath("/teacher/products")
    revalidatePath("/store")
    return { productId: product.id }
  } catch {
    // The only realistic failure here is the slug's unique constraint.
    return { errorCode: "slug_taken" }
  }
}
