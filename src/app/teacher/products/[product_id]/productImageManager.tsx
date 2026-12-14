"use client"

import { useRef, useState, useTransition } from "react"

import Image from "next/image"

import {
  add_product_image,
  delete_product_image,
  set_main_product_image,
} from "@actions"

import { ProductImage } from "@types"

import { uploadToBlob } from "../uploadToBlob"

type ProductImageManagerProps = {
  productId: number
  productSlug: string
  images: ProductImage[]
}

export function ProductImageManager({
  productId,
  productSlug,
  images,
}: ProductImageManagerProps) {
  const [isPending, startTransition] = useTransition()
  const [uploading, setUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  async function handleUpload(file: File) {
    setUploading(true)
    try {
      const { url, fileName } = await uploadToBlob(
        file,
        `store/${productSlug}`,
      )
      await add_product_image(productId, url, fileName)
    } finally {
      setUploading(false)
      if (fileInputRef.current)
        fileInputRef.current.value = ""
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-3">
        {images.map((image) => (
          <div
            key={image.id}
            className="flex w-28 flex-col items-center gap-1"
          >
            <div className="relative size-28 overflow-hidden rounded-md bg-gray-100 dark:bg-slate-800">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="112px"
                className="object-cover"
              />
            </div>
            <button
              type="button"
              disabled={isPending || image.isMain}
              onClick={() =>
                startTransition(async () => {
                  await set_main_product_image(
                    productId,
                    image.id,
                  )
                })
              }
              className="text-xs text-slate-600 underline-offset-2 hover:underline disabled:cursor-default disabled:text-slate-400 disabled:no-underline dark:text-slate-400"
            >
              {image.isMain ? "Main" : "Set as main"}
            </button>
            <button
              type="button"
              disabled={isPending}
              onClick={() =>
                startTransition(async () => {
                  await delete_product_image(
                    productId,
                    image.id,
                  )
                })
              }
              className="text-xs text-red-600 hover:underline dark:text-red-400"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        disabled={uploading}
        onChange={(e) => {
          const file = e.target.files?.[0]
          if (file) handleUpload(file)
        }}
        className="text-sm"
      />
      {uploading && (
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Uploading...
        </p>
      )}
    </div>
  )
}
