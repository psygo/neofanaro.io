"use client"

import { useActionState } from "react"

import {
  create_product,
  update_product,
  type ProductFormState,
} from "@actions"

import { ProductFromDb } from "@types"

const inputClasses =
  "rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-slate-700 focus:outline-2 focus:outline-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
const labelClasses =
  "flex flex-col gap-1 text-sm font-semibold text-slate-700 dark:text-slate-300"

function errorMessage(
  errorCode: ProductFormState["errorCode"],
) {
  switch (errorCode) {
    case "not_authorized":
      return "Not authorized."
    case "invalid_fields":
      return "All fields are required, and price can't be negative."
    case "slug_taken":
      return "That slug is already in use by another product."
    default:
      return null
  }
}

type ProductFormProps = {
  product?: ProductFromDb
  onCreated?: (productId: number) => void
}

export function ProductForm({
  product,
  onCreated,
}: ProductFormProps) {
  const action = product
    ? update_product.bind(null, product.id)
    : create_product
  const [state, formAction, isPending] = useActionState<
    ProductFormState,
    FormData
  >(async (prevState, formData) => {
    const result = await action(prevState, formData)
    if (!product && result.productId && onCreated) {
      onCreated(result.productId)
    }
    return result
  }, {})

  return (
    <form
      action={formAction}
      className="mx-auto flex w-full max-w-lg flex-col gap-3"
    >
      <label className={labelClasses}>
        Slug
        <input
          name="slug"
          type="text"
          required
          pattern="[a-z0-9]+(-[a-z0-9]+)*"
          title="Lowercase, dash-separated (e.g. my-product)"
          defaultValue={product?.slug}
          className={inputClasses}
        />
      </label>
      <label className={labelClasses}>
        Title (English)
        <input
          name="titleEn"
          type="text"
          required
          defaultValue={product?.titleEn}
          className={inputClasses}
        />
      </label>
      <label className={labelClasses}>
        Title (Portuguese)
        <input
          name="titlePt"
          type="text"
          required
          defaultValue={product?.titlePt}
          className={inputClasses}
        />
      </label>
      <label className={labelClasses}>
        Description (English, Markdown supported)
        <textarea
          name="descriptionEn"
          required
          rows={3}
          defaultValue={product?.descriptionEn}
          className={inputClasses}
        />
      </label>
      <label className={labelClasses}>
        Description (Portuguese, Markdown supported)
        <textarea
          name="descriptionPt"
          required
          rows={3}
          defaultValue={product?.descriptionPt}
          className={inputClasses}
        />
      </label>
      <label className={labelClasses}>
        Price (USD)
        <input
          name="priceDollars"
          type="number"
          step="0.01"
          min="0"
          required
          defaultValue={
            product
              ? (product.priceCents / 100).toFixed(2)
              : undefined
          }
          className={inputClasses}
        />
      </label>
      <label className={labelClasses}>
        Price (BRL, optional — falls back to USD)
        <input
          name="priceReais"
          type="number"
          step="0.01"
          min="0"
          defaultValue={
            product?.priceCentsBrl != null
              ? (product.priceCentsBrl / 100).toFixed(2)
              : undefined
          }
          className={inputClasses}
        />
      </label>
      <label className={labelClasses}>
        Tags (comma-separated)
        <input
          name="tags"
          type="text"
          defaultValue={product?.tags.join(", ")}
          className={inputClasses}
        />
      </label>
      <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
        <input
          name="active"
          type="checkbox"
          defaultChecked={product?.active ?? true}
        />
        Active (visible in the store)
      </label>
      {errorMessage(state.errorCode) && (
        <p className="text-sm text-red-600 dark:text-red-400">
          {errorMessage(state.errorCode)}
        </p>
      )}
      <button
        type="submit"
        disabled={isPending}
        className="w-40 cursor-pointer self-start rounded-lg bg-slate-100 px-4 py-2 text-center ring-1 ring-slate-200 transition duration-300 hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-slate-800 dark:ring-slate-700 dark:hover:bg-slate-700"
      >
        {isPending
          ? "Saving..."
          : product
            ? "Save changes"
            : "Create product"}
      </button>
    </form>
  )
}
