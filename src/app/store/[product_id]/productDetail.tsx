"use client"

import { useState } from "react"

import Image from "next/image"
import Link from "next/link"

import { ProductFromDb, ProductImage } from "@types"

import { containerOutline } from "@styles"

import { useLang } from "@hooks"

import { getMainImage, localizedText } from "@utils"

import { ArticleImageLightbox } from "@components/articles/articleImageLightbox"
import { MarkdownText } from "@components/common/markdownText"

import { formatPrice } from "../formatPrice"
import { primaryButtonClasses } from "../storeHeader"
import { useStore } from "../storeProvider"

type ProductDetailProps = {
  product: ProductFromDb
}

export function ProductDetail({
  product,
}: ProductDetailProps) {
  const lang = useLang()
  const { cart, addToCart } = useStore()
  const quantityInCart = cart[product.id] ?? 0
  const [lightboxImage, setLightboxImage] =
    useState<ProductImage | null>(null)

  const mainImage = getMainImage(product.images)
  const otherImages = product.images.filter(
    (image) => image.id !== mainImage?.id,
  )

  return (
    <section className="flex flex-col gap-4">
      <Link
        href="/store"
        className="text-sm text-gray-600 hover:underline dark:text-slate-400"
      >
        {lang === "pt"
          ? "← Voltar à loja"
          : "← Back to store"}
      </Link>
      <div className="flex flex-col gap-6 md:flex-row md:items-start">
        {mainImage && (
          <div className="flex flex-col gap-2 md:w-1/2">
            <button
              type="button"
              onClick={() => setLightboxImage(mainImage)}
              className="relative aspect-3/4 w-full cursor-zoom-in overflow-hidden rounded-lg bg-gray-100 dark:bg-slate-800"
            >
              <Image
                src={mainImage.src}
                alt={mainImage.alt}
                fill
                sizes="(min-width: 768px) 42rem, 100vw"
                className="object-contain"
              />
            </button>
            {otherImages.length > 0 && (
              <div className="flex gap-2 overflow-x-auto">
                {otherImages.map((image) => (
                  <button
                    key={image.id}
                    type="button"
                    onClick={() => setLightboxImage(image)}
                    className="relative aspect-3/4 h-24 shrink-0 cursor-zoom-in overflow-hidden rounded-md bg-gray-100 dark:bg-slate-800"
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="72px"
                      className="object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
        <div
          className={`${containerOutline} flex flex-col gap-4 md:w-1/2`}
        >
          <h1 className="text-xl font-black sm:text-2xl">
            {localizedText(
              product.titleEn,
              product.titlePt,
              lang,
            )}
          </h1>
          <MarkdownText
            content={localizedText(
              product.descriptionEn,
              product.descriptionPt,
              lang,
            )}
            className="text-gray-700 dark:text-slate-300"
          />
          <div className="flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-2xl border border-gray-300 bg-gray-100 px-2 py-0.5 text-xs font-semibold text-gray-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex items-center justify-between gap-4 border-t border-gray-200 pt-4 dark:border-slate-700">
            <p className="text-xl font-bold">
              {formatPrice(product.priceCents, lang)}
            </p>
            <div className="flex items-center gap-3">
              {quantityInCart > 0 && (
                <p className="text-sm text-gray-600 dark:text-slate-400">
                  {lang === "pt"
                    ? `${quantityInCart} no carrinho`
                    : `${quantityInCart} in cart`}
                </p>
              )}
              <button
                type="button"
                onClick={() => addToCart(product.id)}
                className={primaryButtonClasses}
              >
                {lang === "pt"
                  ? "Adicionar"
                  : "Add to cart"}
              </button>
            </div>
          </div>
        </div>
      </div>
      {lightboxImage && (
        <ArticleImageLightbox
          src={lightboxImage.src}
          alt={lightboxImage.alt}
          onClose={() => setLightboxImage(null)}
        />
      )}
    </section>
  )
}
