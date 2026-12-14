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
            className="cursor-pointer text-sm text-red-600 hover:underline disabled:cursor-default disabled:text-red-400 dark:text-red-400"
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
        className="text-sm text-slate-500 file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-slate-100 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-slate-700 hover:file:bg-slate-200 disabled:file:cursor-default dark:text-slate-400 dark:file:bg-slate-800 dark:file:text-slate-200 dark:hover:file:bg-slate-700"
      />
      {uploading && (
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Uploading...
        </p>
      )}
    </div>
  )
}
