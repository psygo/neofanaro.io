"use client"

import { useState } from "react"

import Image from "next/image"

import { WithReactChildren } from "@types"

import { ArticleImageLightbox } from "./articleImageLightbox"
import { ResizableMedia } from "./resizableMedia"

type ArticleImageWithLegendProps = WithReactChildren & {
  src: string
  alt?: string
  height?: number
  width?: number
  className?: string
  backgroundColor?: string
}

export function ArticleImageWithLegend({
  src,
  alt = "",
  height = 300,
  width = 300,
  className = "rounded-lg",
  backgroundColor,
  children,
}: ArticleImageWithLegendProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false)

  return (
    <div className="flex flex-col items-center gap-2 pt-4 pb-2.5">
      <ResizableMedia defaultWidth={width} className="px-4">
        {/* Clipping via an ancestor's `overflow-hidden`, rather than
            relying on the <img> to clip its own raster content with
            its own `border-radius`, sidesteps a real Chromium
            GPU-compositor bug where a large photographic image's
            corners fail to round under hardware-accelerated
            rendering — reproduces in real Chrome, not in headless/
            software-rendered testing, so it's easy to miss. */}
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className={`block w-full cursor-zoom-in overflow-hidden ${className}`}
          style={{ backgroundColor }}
        >
          <Image
            loading="eager"
            src={src}
            height={height}
            width={width}
            // Mirrors the `maxWidth` above: the image renders at
            // `width`px once the viewport is that wide, and shrinks
            // to fill it (via .responsive-image's width:100%) below
            // that. Without this, the default "100vw" hint has
            // Next.js request (and downscale) a much bigger image
            // than what's ever actually displayed.
            sizes={`(min-width: ${width}px) ${width}px, 100vw`}
            alt={alt}
            className="responsive-image mt-0 mb-0 block"
          />
        </button>
      </ResizableMedia>
      <div className="px-10 text-sm text-slate-600 sm:text-base dark:text-slate-400 [&>p]:mt-0 [&>p]:mb-0">
        {children}
      </div>
      {lightboxOpen && (
        <ArticleImageLightbox
          src={src}
          alt={alt}
          backgroundColor={backgroundColor}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </div>
  )
}
