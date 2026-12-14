"use client"

import { useRouter } from "next/navigation"

import { ProductForm } from "../productForm"

export function NewProductForm() {
  const router = useRouter()

  return (
    <ProductForm
      onCreated={(productId) => {
        router.push(`/teacher/products/${productId}`)
        router.refresh()
      }}
    />
  )
}
