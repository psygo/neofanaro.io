"use client"

import { useState } from "react"

import Image from "next/image"
import Link from "next/link"

import { ProductFromDb, ProductImage } from "@types"

import { containerOutline } from "@styles"

import { useLang } from "@hooks"

import {
  getMainImage,
  localizedText,
  splitProductTags,
} from "@utils"

import { ArticleImageLightbox } from "@components/articles/articleImageLightbox"
import { MarkdownText } from "@components/common/markdownText"
import { ProductFormatTags } from "@components/common/productFormatTags"

import { formatProductPrice } from "../formatPrice"
import { primaryButtonClasses } from "../storeHeader"
import { useStore } from "../storeProvider"
import { getWisePayUrl } from "../wisePayUrl"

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

  const images = product.images
  const mainImage = getMainImage(images)
  const [currentIndex, setCurrentIndex] = useState(() => {
    const index = images.findIndex(
      (image) => image.id === mainImage?.id,
    )
    return index === -1 ? 0 : index
  })
  const currentImage = images[currentIndex] ?? mainImage
  const { formatTags, topicTags } = splitProductTags(
    product.tags,
  )
  // Lessons are booked manually, not fulfilled digitally — paying
  // through Wise instead of Stripe checkout avoids the cut Stripe
  // takes on an in-person service.
  const isWisePayment = product.tags.includes("lesson")
  const otherImages = images.filter(
    (image) => image.id !== currentImage?.id,
  )

  function showPreviousImage() {
    setCurrentIndex(
      (index) =>
        (index - 1 + images.length) % images.length,
    )
  }

  function showNextImage() {
    setCurrentIndex((index) => (index + 1) % images.length)
  }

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
        {currentImage && (
          <div className="flex flex-col gap-2 md:w-1/2">
            <div className="relative aspect-3/4 w-full overflow-hidden rounded-lg bg-gray-100 dark:bg-slate-800">
              <button
                type="button"
                onClick={() =>
                  setLightboxImage(currentImage)
                }
                className="absolute inset-0 cursor-zoom-in"
              >
                <Image
                  src={currentImage.src}
                  alt={currentImage.alt}
                  fill
                  sizes="(min-width: 768px) 42rem, 100vw"
                  className="object-contain"
                />
              </button>
              {images.length > 1 && (
                <>
                  <ImageCarouselArrow
                    direction="left"
                    onClick={showPreviousImage}
                  />
                  <ImageCarouselArrow
                    direction="right"
                    onClick={showNextImage}
                  />
                </>
              )}
            </div>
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
          <ProductFormatTags tags={formatTags} />
          <MarkdownText
            content={localizedText(
              product.descriptionEn,
              product.descriptionPt,
              lang,
            )}
            className="text-gray-700 dark:text-slate-300"
          />
          <div className="flex flex-wrap gap-2">
            {topicTags.map((tag) => (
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
              {formatProductPrice(product, lang)}
            </p>
            <div className="flex items-center gap-3">
              {isWisePayment ? (
                <a
                  href={getWisePayUrl(product.priceCents)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={primaryButtonClasses}
                >
                  {lang === "pt"
                    ? "Pagar com Wise"
                    : "Pay with Wise"}
                </a>
              ) : (
                <>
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
                </>
              )}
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

function ImageCarouselArrow({
  direction,
  onClick,
}: {
  direction: "left" | "right"
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={
        direction === "left"
          ? "Previous image"
          : "Next image"
      }
      className={`absolute top-1/2 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/50 text-white transition hover:bg-black/70 ${
        direction === "left" ? "left-2" : "right-2"
      }`}
    >
      <svg
        className={`size-4 ${direction === "left" ? "rotate-180" : ""}`}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m9 6 6 6-6 6" />
      </svg>
    </button>
  )
}
