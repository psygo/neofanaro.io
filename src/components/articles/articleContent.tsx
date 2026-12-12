"use client"

import { useId, useState, type ReactNode } from "react"

import Image from "next/image"
import Link from "next/link"

import { WithReactChildren } from "@types"

import { slugify } from "@utils"

import { ArticleImageLightbox } from "./articleImageLightbox"

export { ArticleTableOfContents } from "./articleToc"
export { DiagramRef } from "./diagramRef"

export function ArticleSection({
  children,
}: WithReactChildren) {
  return <section className="mt-10">{children}</section>
}

export function ArticleSubSection({
  children,
}: WithReactChildren) {
  return <section className="mt-8">{children}</section>
}

type ArticleParagraphProps = WithReactChildren & {
  textAlign?: React.CSSProperties["textAlign"]
}

export function ArticleParagraph({
  children,
  textAlign = "justify",
}: ArticleParagraphProps) {
  return (
    <p className="hyphens-auto" style={{ textAlign }}>
      {children}
    </p>
  )
}

type ArticleQuoteProps = WithReactChildren & {
  textAlign?: React.CSSProperties["textAlign"]
}

export function ArticleQuote({
  children,
  textAlign = "justify",
}: ArticleQuoteProps) {
  return (
    <p
      className="px-8 hyphens-auto italic"
      // className="relative px-8 pt-2 hyphens-auto before:absolute before:top-0 before:left-3 before:font-serif before:text-4xl before:leading-none before:text-slate-400 before:content-['\201C'] after:absolute after:top-0 after:right-3 after:font-serif after:text-4xl after:leading-none after:text-slate-400 after:content-['\201D'] dark:before:text-slate-400 dark:after:text-slate-400"
      style={{ textAlign }}
    >
      {children}
    </p>
  )
}

type ArticleLinkProps = {
  children: React.ReactNode
  href: string
  internal?: boolean
}

export function ArticleLink({
  children,
  href,
  internal = false,
}: ArticleLinkProps) {
  return (
    <Link
      className={`${
        internal
          ? "text-red-700 dark:text-red-400"
          : "text-purple-700 dark:text-purple-400"
      } underline underline-offset-4 [&:has(>_code)]:decoration-gray-700 [&:has(>_code)]:underline-offset-8`}
      href={href}
      target="_blank"
      rel="noreferrer noopener"
    >
      {children}
    </Link>
  )
}

const listPadding = "pr-5 pl-8 sm:pr-8 sm:pl-12"

export function ArticleOrderedList({
  children,
}: WithReactChildren) {
  return (
    <ol
      className={`${listPadding} text-justify hyphens-auto [&>li]:my-1 [&>li]:pl-1`}
    >
      {children}
    </ol>
  )
}

export function ArticleUnorderedList({
  children,
}: WithReactChildren) {
  return (
    <ul
      className={`${listPadding} sm:12 mt-0 mb-0 text-justify hyphens-auto [&>li]:my-1 [&>li]:pl-0.5 [&>li]:marker:text-slate-700 dark:[&>li]:marker:text-slate-400`}
    >
      {children}
    </ul>
  )
}

type ArticleImageProps = {
  src: string
  alt: string
  className?: string
  backgroundColor?: string
}

export function ArticleImage({
  src,
  alt,
  className = "mx-auto h-full w-full px-3",
  backgroundColor,
}: ArticleImageProps) {
  return (
    <Image
      src={src}
      width={0}
      height={0}
      sizes="100vw"
      className={className}
      style={{ backgroundColor }}
      alt={alt}
    />
  )
}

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
      <div
        className="w-full px-4"
        style={{ maxWidth: `${width}px` }}
      >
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
      </div>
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

type ImageLegendProps = WithReactChildren & {
  textAlign?: React.CSSProperties["textAlign"]
}

export function ImageLegend({
  children,
  textAlign = "left",
}: ImageLegendProps) {
  return (
    <div
      className="mx-auto max-w-100 hyphens-auto"
      style={{ textAlign }}
    >
      {children}
    </div>
  )
}

export function ArticleCode({
  children,
}: WithReactChildren) {
  return (
    <code className="rounded bg-gray-700 px-1.5 py-0.5 font-mono text-[0.8em] font-medium text-gray-100 before:content-[''] after:content-['']">
      {children}
    </code>
  )
}

// A readable slug when the title is plain text (e.g. "Problem 2479"
// -> "problem-2479"), so the TOC and the heading's own permalink
// share a stable, shareable URL instead of useId()'s opaque one.
// Falls back to that opaque id for titles with non-text children,
// or if two titles slugify to the same thing.
function useHeadingId(
  children: WithReactChildren["children"],
): string {
  const fallbackId = useId()
  return typeof children === "string"
    ? slugify(children) || fallbackId
    : fallbackId
}

export function ArticleSectionTitle({
  children,
}: WithReactChildren) {
  const id = useHeadingId(children)

  // The visible number is a CSS counter (see .article-section-title
  // in globals.css), not React state — it has to stay in sync with
  // however many of these render, and a counter can't desync the way
  // a second, independently-maintained number could.
  return (
    <h2
      id={id}
      className="article-section-title font-extrabold"
    >
      <a
        href={`#${id}`}
        className="font-extrabold text-inherit no-underline hover:underline"
      >
        {children}
      </a>
    </h2>
  )
}

// Numbered like "2.1." (section.subsection) via the same
// CSS-counter approach as ArticleSectionTitle — see
// .article-subsection-title in globals.css.
export function ArticleSubSectionTitle({
  children,
}: WithReactChildren) {
  const id = useHeadingId(children)

  return (
    <h3
      id={id}
      className="article-subsection-title font-bold"
    >
      <a
        href={`#${id}`}
        className="font-bold text-inherit no-underline hover:underline"
      >
        {children}
      </a>
    </h3>
  )
}

export function ArticleBlockQuote({
  children,
}: WithReactChildren) {
  return (
    <blockquote className="mr-8 ml-8 border-gray-300 pl-2.5 font-normal text-slate-600 not-italic dark:border-slate-700 dark:text-slate-400 [&_p:first-of-type]:before:content-[''] [&_p:last-of-type]:after:content-['']">
      {children}
    </blockquote>
  )
}

type ArticleIframeProps = {
  title: string
  src: string
  // Rendered below the iframe, inside the same width-capped column —
  // meant for an `ImageLegend` caption, but takes anything.
  children?: ReactNode
}

// Shared caption slot under an iframe, matching `ImageLegend`'s own
// text styling (see `ArticleImageWithLegend`) so a caption reads the
// same whether it sits under an image or an iframe.
function ArticleIframeCaption({
  children,
}: WithReactChildren) {
  return (
    <div className="px-2 text-sm text-slate-600 sm:text-base dark:text-slate-400 [&>p]:mt-0 [&>p]:mb-0">
      {children}
    </div>
  )
}

export function ArticleIframe({
  title,
  src,
  children,
}: ArticleIframeProps) {
  return (
    <div className="flex flex-col gap-2">
      <iframe
        id="inlineFrameExample"
        title={title}
        width={0}
        height={0}
        src={src}
        className="mx-auto h-60 w-full px-3"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
      {children && (
        <ArticleIframeCaption>
          {children}
        </ArticleIframeCaption>
      )}
    </div>
  )
}

export function ArticleYouTubeIframe({
  src,
  title,
  children,
}: ArticleIframeProps) {
  return (
    <div className="mt-5 mb-5 flex justify-center">
      <div className="mx-2 flex w-full max-w-lg flex-col gap-2 sm:mx-6">
        <div className="flex aspect-video w-full items-center overflow-hidden rounded-md border border-slate-200 shadow-lg sm:rounded-lg dark:border-slate-700">
          <iframe
            className="h-full w-full"
            src={src}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        {children && (
          <ArticleIframeCaption>
            {children}
          </ArticleIframeCaption>
        )}
      </div>
    </div>
  )
}

export function ArticleBilibiliIframe({
  src,
  title,
  children,
}: ArticleIframeProps) {
  // Unlike YouTube, bilibili's player autoplays (muted) purely from
  // its own URL param, regardless of the iframe's `allow` list — so
  // disabling autoplay has to happen here rather than via `allow`.
  const autoplayDisabledSrc = src.includes("autoplay=")
    ? src
    : `${src}&autoplay=0`

  return (
    <div className="mt-5 mb-5 flex justify-center">
      <div className="mx-6 flex w-full max-w-lg flex-col gap-2">
        <div className="flex aspect-video w-full items-center overflow-hidden rounded-lg border border-slate-200 shadow-lg dark:border-slate-700">
          <iframe
            className="h-full w-full"
            src={autoplayDisabledSrc}
            title={title}
            scrolling="no"
            allow="encrypted-media; fullscreen"
            allowFullScreen
          />
        </div>
        {children && (
          <ArticleIframeCaption>
            {children}
          </ArticleIframeCaption>
        )}
      </div>
    </div>
  )
}

// AI Sensei's own page always renders a fixed-height top bar (64px)
// above a square board (exactly as tall as it is wide), followed by
// the player names, move-review arrows and win-rate graph, which
// together always add a further fixed 493.765625px below the board
// regardless of viewport width (measured directly against the live
// site at several widths, under its own mobile layout breakpoint —
// above ~700px wide it switches to a sidebar layout instead of this
// top bar). So the iframe is rendered one `cqw`-scaled copy of itself
// (`containerType` on its container below) oversized by the top bar's
// height, then pulled up by that same amount and clipped by the
// container's `overflow-hidden` — cropping the top bar out while
// keeping the board, arrows and graph, at any width.
const AI_SENSEI_TOP_BAR_HEIGHT = 64
const AI_SENSEI_CONTENT_BELOW_BOARD = 493.765625

type ArticleAiSenseiIframeProps = ArticleIframeProps & {
  // Which move AI Sensei opens the game at — its own `?move=N` URL
  // param.
  move?: number
}

export function ArticleAiSenseiIframe({
  src,
  title,
  move,
  children,
}: ArticleAiSenseiIframeProps) {
  const srcWithMove =
    move === undefined
      ? src
      : `${src}${src.includes("?") ? "&" : "?"}move=${move}`

  return (
    <div className="mt-5 mb-5 flex justify-center">
      <div
        className="mx-2 flex w-full max-w-lg flex-col gap-2 sm:mx-6"
        style={{ containerType: "inline-size" }}
      >
        <div
          className="overflow-hidden rounded-md border border-slate-200 shadow-lg sm:rounded-lg dark:border-slate-700"
          style={{
            height: `calc(100cqw + ${AI_SENSEI_CONTENT_BELOW_BOARD}px)`,
          }}
        >
          <iframe
            src={srcWithMove}
            title={title}
            style={{
              width: "100cqw",
              height: `calc(100cqw + ${AI_SENSEI_TOP_BAR_HEIGHT + AI_SENSEI_CONTENT_BELOW_BOARD}px)`,
              marginTop: `-${AI_SENSEI_TOP_BAR_HEIGHT}px`,
              border: 0,
            }}
          />
        </div>
        {children && (
          <ArticleIframeCaption>
            {children}
          </ArticleIframeCaption>
        )}
      </div>
    </div>
  )
}

// Instagram's own "/embed/" page has no fixed-pixel chrome to crop out
// (unlike AI Sensei's top bar) — its total height just scales linearly
// with width, measured here across several widths against the actual
// embed page: height ≈ 1.3 * width + 207.14px.
const INSTAGRAM_HEIGHT_RATIO = 1.3
const INSTAGRAM_FIXED_CHROME_PX = 207.14

export function ArticleInstagramIframe({
  src,
  title,
  children,
}: ArticleIframeProps) {
  const embedSrc = `${src.split("?")[0].replace(/\/$/, "")}/embed/`

  return (
    <div className="mt-8 mb-5 flex justify-center">
      <div
        className="mx-2 flex w-full max-w-lg flex-col gap-2 sm:mx-6"
        style={{ containerType: "inline-size" }}
      >
        <div
          className="overflow-hidden rounded-md border border-slate-200 shadow-lg sm:rounded-lg dark:border-slate-700"
          style={{
            height: `calc(${INSTAGRAM_HEIGHT_RATIO * 100}cqw + ${INSTAGRAM_FIXED_CHROME_PX}px)`,
          }}
        >
          <iframe
            src={embedSrc}
            title={title}
            scrolling="no"
            style={{
              width: "100%",
              height: "100%",
              border: 0,
            }}
          />
        </div>
        {children && (
          <ArticleIframeCaption>
            {children}
          </ArticleIframeCaption>
        )}
      </div>
    </div>
  )
}

export function ArticleDivider() {
  return (
    <hr className="mt-6 mb-6 border border-gray-300 dark:border-slate-700" />
  )
}

type NoWrapProps = WithReactChildren

export function NoWrap({ children }: NoWrapProps) {
  return (
    <span className="whitespace-nowrap">{children}</span>
  )
}

type ArticleTimestampProps = WithReactChildren

export function ArticleTimestamp({
  children,
}: ArticleTimestampProps) {
  return <span className="text-gray-200">{children}</span>
}
