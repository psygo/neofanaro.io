export type ParsedProductForm = {
  slug: string
  titleEn: string
  titlePt: string
  descriptionEn: string
  descriptionPt: string
  priceCents: number
  priceCentsBrl: number | null
  tags: string[]
  active: boolean
}

function parseTags(formData: FormData): string[] {
  return String(formData.get("tags") || "")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean)
}

// Shared by create_product and update_product — both post the same
// fields from the same <ProductForm>.
export function parseProductForm(
  formData: FormData,
): ParsedProductForm | undefined {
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
  const priceReais = String(
    formData.get("priceReais") || "",
  ).trim()
  const priceBrl =
    priceReais === "" ? null : Number(priceReais)
  const active = formData.get("active") === "on"

  if (
    !slug ||
    !titleEn ||
    !titlePt ||
    !descriptionEn ||
    !descriptionPt ||
    !Number.isFinite(priceDollars) ||
    priceDollars < 0 ||
    (priceBrl !== null &&
      (!Number.isFinite(priceBrl) || priceBrl < 0))
  ) {
    return undefined
  }

  return {
    slug,
    titleEn,
    titlePt,
    descriptionEn,
    descriptionPt,
    priceCents: Math.round(priceDollars * 100),
    priceCentsBrl:
      priceBrl === null ? null : Math.round(priceBrl * 100),
    tags: parseTags(formData),
    active,
  }
}
