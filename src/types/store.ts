export type ProductImage = {
  id: number
  productId: number
  src: string
  alt: string
  isMain: boolean
  sortOrder: number
}

export type ProductFromDb = {
  id: number
  slug: string
  titleEn: string
  titlePt: string
  descriptionEn: string
  descriptionPt: string
  priceCents: number
  priceCentsBrl: number | null
  tags: string[]
  active: boolean
  images: ProductImage[]
  fileBlobUrl: string | null
  fileName: string | null
  sortOrder: number
}

export type CartItemWithProduct = {
  productId: number
  quantity: number
  product: ProductFromDb
}

export type OrderWithItems = {
  orderNumber: string
  status: string
  totalCents: number
  items: {
    productId: number
    quantity: number
    unitPriceCents: number
    titleEn: string
    titlePt: string
  }[]
}
