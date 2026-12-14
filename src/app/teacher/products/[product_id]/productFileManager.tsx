"use client"

import { useRef, useState, useTransition } from "react"

import {
  remove_product_file,
  set_product_file,
} from "@actions"

import { uploadToBlob } from "../uploadToBlob"

type ProductFileManagerProps = {
  productId: number
  productSlug: string
  fileName: string | null
}

export function ProductFileManager({
  productId,
  productSlug,
  fileName,
}: ProductFileManagerProps) {
  const [isPending, startTransition] = useTransition()
  const [uploading, setUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  async function handleUpload(file: File) {
    setUploading(true)
    try {
      const { url, fileName: name } = await uploadToBlob(
        file,
        `store-files/${productSlug}`,
      )
      await set_product_file(productId, url, name)
    } finally {
      setUploading(false)
      if (fileInputRef.current)
        fileInputRef.current.value = ""
    }
  }

  return (
    <div className="flex flex-col gap-2">
      {fileName ? (
        <div className="flex items-center gap-3">
          <p className="text-sm text-slate-700 dark:text-slate-300">
            {fileName}
          </p>
          <button
            type="button"
            disabled={isPending}
            onClick={() =>
              startTransition(async () => {
                await remove_product_file(productId)
              })
            }
            className="text-sm text-red-600 hover:underline dark:text-red-400"
          >
            Remove
          </button>
        </div>
      ) : (
        <p className="text-sm text-slate-500 dark:text-slate-400">
          No digital file attached — buyers won&apos;t get a
          download email for this product.
        </p>
      )}
      <input
        ref={fileInputRef}
        type="file"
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
