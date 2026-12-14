import { ProductImage } from "@types"

// Falls back to the first image (by the same main-first, sortOrder
// ordering getImagesByProductIds already returns) if none is flagged
// main yet — so a product with pictures but no explicit thumbnail
// still shows something instead of the empty placeholder.
export function getMainImage(
  images: ProductImage[],
): ProductImage | undefined {
  return images.find((image) => image.isMain) ?? images[0]
}
