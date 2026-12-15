"use client"

import { useRef, useState, useTransition } from "react"

import Image from "next/image"

import {
  add_product_image,
  delete_product_image,
  move_product_image,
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
  const [uploadProgress, setUploadProgress] = useState<{
    done: number
    total: number
  } | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  async function handleUpload(files: File[]) {
    setUploadProgress({ done: 0, total: files.length })
    try {
      // Uploaded one at a time rather than in parallel: each insert
      // picks its sortOrder (and whether it's the first/main image)
      // from the current rows, which would race if done concurrently.
      for (let i = 0; i < files.length; i++) {
        const file = files[i]
        const { url, fileName } = await uploadToBlob(
          file,
          `store/${productSlug}`,
        )
        await add_product_image(productId, url, fileName)
        setUploadProgress({
          done: i + 1,
          total: files.length,
        })
      }
    } finally {
      setUploadProgress(null)
      if (fileInputRef.current)
        fileInputRef.current.value = ""
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-3">
        {images.map((image, index) => (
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
            <div className="flex gap-2">
              <button
                type="button"
                disabled={isPending || index === 0}
                onClick={() =>
                  startTransition(async () => {
                    await move_product_image(
                      productId,
                      image.id,
                      "left",
                    )
                  })
                }
                aria-label="Move image left"
                className="cursor-pointer text-xs text-slate-600 underline-offset-2 hover:underline disabled:cursor-default disabled:text-slate-400 disabled:no-underline dark:text-slate-400"
              >
                ←
              </button>
              <button
                type="button"
                disabled={
                  isPending || index === images.length - 1
                }
                onClick={() =>
                  startTransition(async () => {
                    await move_product_image(
                      productId,
                      image.id,
                      "right",
                    )
                  })
                }
                aria-label="Move image right"
                className="cursor-pointer text-xs text-slate-600 underline-offset-2 hover:underline disabled:cursor-default disabled:text-slate-400 disabled:no-underline dark:text-slate-400"
              >
                →
              </button>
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
              className="cursor-pointer text-xs text-slate-600 underline-offset-2 hover:underline disabled:cursor-default disabled:text-slate-400 disabled:no-underline dark:text-slate-400"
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
              className="cursor-pointer text-xs text-red-600 hover:underline disabled:cursor-default disabled:text-red-400 dark:text-red-400"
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
        multiple
        disabled={uploadProgress !== null}
        onChange={(e) => {
          const files = Array.from(e.target.files ?? [])
          if (files.length > 0) handleUpload(files)
        }}
        className="text-sm text-slate-500 file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-slate-100 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-slate-700 hover:file:bg-slate-200 disabled:file:cursor-default dark:text-slate-400 dark:file:bg-slate-800 dark:file:text-slate-200 dark:hover:file:bg-slate-700"
      />
      {uploadProgress && (
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Uploading {uploadProgress.done}/
          {uploadProgress.total}...
        </p>
      )}
    </div>
  )
}
