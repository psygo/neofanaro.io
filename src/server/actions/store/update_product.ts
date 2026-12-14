"use server"

import { eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"

import { db, productsTable } from "@db"
import { getCurrentPlayer } from "@server/auth/session"

import { ProductFormState } from "./create_product"

function parseTags(raw: FormData): string[] {
  return String(raw.get("tags") || "")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean)
}

export async function update_product(
  productId: number,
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
    await db
      .update(productsTable)
      .set({
        slug,
        titleEn,
        titlePt,
        descriptionEn,
        descriptionPt,
        priceCents: Math.round(priceDollars * 100),
        tags: parseTags(formData),
        active,
      })
      .where(eq(productsTable.id, productId))

    revalidatePath("/teacher/products")
    revalidatePath(`/teacher/products/${productId}`)
    revalidatePath("/store")
    revalidatePath(`/store/${slug}`)
    return { productId }
  } catch {
    return { errorCode: "slug_taken" }
  }
}
