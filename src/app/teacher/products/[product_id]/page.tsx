import { notFound, redirect } from "next/navigation"
import { Metadata } from "next"

import { Main } from "@components/common/main"

import {
  get_product_by_id_admin,
  getCurrentPlayer,
} from "@server"

import { ProductForm } from "../productForm"
import { ProductFileManager } from "./productFileManager"
import { ProductImageManager } from "./productImageManager"

type EditProductPageProps = {
  params: Promise<{ product_id: string }>
}

export const metadata: Metadata = { title: "Edit Product" }

export default async function EditProductPage({
  params,
}: EditProductPageProps) {
  const player = await getCurrentPlayer()
  if (!player?.moderator) redirect("/")

  const { product_id } = await params
  const productId = Number(product_id)
  if (!Number.isInteger(productId)) notFound()

  const product = await get_product_by_id_admin(productId)
  if (!product) notFound()

  return (
    <Main>
      <section className="flex flex-col items-center gap-8">
        <h1 className="text-2xl font-bold">Edit product</h1>

        <ProductForm product={product} />

        <div className="flex w-full max-w-lg flex-col gap-2">
          <h2 className="text-lg font-bold">Images</h2>
          <ProductImageManager
            productId={product.id}
            productSlug={product.slug}
            images={product.images}
          />
        </div>

        <div className="flex w-full max-w-lg flex-col gap-2">
          <h2 className="text-lg font-bold">
            Digital file
          </h2>
          <ProductFileManager
            productId={product.id}
            productSlug={product.slug}
            fileName={product.fileName}
          />
        </div>
      </section>
    </Main>
  )
}
