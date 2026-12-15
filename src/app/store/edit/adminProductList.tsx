"use client"

import { useTransition } from "react"

import Link from "next/link"

import { move_product } from "@actions"

import { ProductFromDb } from "@types"

import { formatPrice } from "../formatPrice"

type AdminProductListProps = {
  products: ProductFromDb[]
}

export function AdminProductList({
  products,
}: AdminProductListProps) {
  const [isPending, startTransition] = useTransition()

  return (
    <div className="flex flex-col gap-2">
      {products.map((product, index) => (
        <div
          key={product.id}
          className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900"
        >
          <div className="flex flex-col">
            <button
              type="button"
              disabled={isPending || index === 0}
              onClick={() =>
                startTransition(async () => {
                  await move_product(product.id, "up")
                })
              }
              aria-label="Move product up"
              className="cursor-pointer text-slate-500 hover:text-slate-900 disabled:cursor-default disabled:text-slate-300 dark:text-slate-400 dark:hover:text-slate-100 dark:disabled:text-slate-700"
            >
              ↑
            </button>
            <button
              type="button"
              disabled={
                isPending || index === products.length - 1
              }
              onClick={() =>
                startTransition(async () => {
                  await move_product(product.id, "down")
                })
              }
              aria-label="Move product down"
              className="cursor-pointer text-slate-500 hover:text-slate-900 disabled:cursor-default disabled:text-slate-300 dark:text-slate-400 dark:hover:text-slate-100 dark:disabled:text-slate-700"
            >
              ↓
            </button>
          </div>
          <Link
            href={`/store/edit/${product.id}`}
            className="flex flex-1 items-center justify-between gap-3 rounded-md transition hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <div className="flex flex-col">
              <p className="font-semibold">
                {product.titleEn}
                {!product.active && (
                  <span className="ml-2 text-xs font-normal text-slate-500 dark:text-slate-400">
                    (inactive)
                  </span>
                )}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                /{product.slug}
              </p>
            </div>
            <p className="font-semibold whitespace-nowrap">
              {formatPrice(product.priceCents, "en")}
            </p>
          </Link>
        </div>
      ))}
    </div>
  )
}
