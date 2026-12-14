import { revalidatePath } from "next/cache"

// Every admin product/image/file action needs some subset of these
// revalidated — slug is only known (and only matters for /store/slug)
// when the product itself was just edited, not for an image/file
// change.
export function revalidateProductPaths(
  productId: number,
  slug?: string,
) {
  revalidatePath("/teacher/products")
  revalidatePath(`/teacher/products/${productId}`)
  revalidatePath("/store")
  if (slug) revalidatePath(`/store/${slug}`)
}
