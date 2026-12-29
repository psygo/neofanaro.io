import {
  Geist,
  Geist_Mono,
  Inter,
  Space_Grotesk,
} from "next/font/google"
import localFont from "next/font/local"

import type { SiteTheme } from "@types"

// ---------------------------------------------------------
// Fonts

export const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

export const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

// The Glassy ("glass") site theme's body and display
// faces — only applied under .theme-glass (see globals.css).
export const interFont = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
})

export const spaceGroteskFont = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
})

// KaTeX's own text font (Latin Modern, the classic LaTeX
// typeface), reused here so the "LaTeX" article font option
// doesn't need a separate webfont dependency.
export const latexFont = localFont({
  variable: "--font-latex",
  src: [
    {
      path: "../../node_modules/katex/dist/fonts/KaTeX_Main-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../node_modules/katex/dist/fonts/KaTeX_Main-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../node_modules/katex/dist/fonts/KaTeX_Main-Italic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "../../node_modules/katex/dist/fonts/KaTeX_Main-BoldItalic.woff2",
      weight: "700",
      style: "italic",
    },
  ],
})

// New Computer Modern (Book weight) — the font Philippe's own
// tsumego_workbooks LaTeX project uses for problem numbering, and a
// heavier-looking relative of the KaTeX/Latin Modern face above.
// Licensed under the GUST Font License (LPPL-based, free to embed —
// see the bundled LICENSE.txt).
export const newComputerModernFont = localFont({
  variable: "--font-new-computer-modern",
  src: [
    {
      path: "./fonts/new-computer-modern/NewCM10-Book.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/new-computer-modern/NewCM10-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/new-computer-modern/NewCM10-BookItalic.otf",
      weight: "400",
      style: "italic",
    },
    {
      path: "./fonts/new-computer-modern/NewCM10-BoldItalic.otf",
      weight: "700",
      style: "italic",
    },
  ],
})

// Adobe Garamond Pro is a commercial Adobe font (also used, as the
// main body font, by tsumego_workbooks) — it can't be bundled as a
// webfont here, so this just references it by name for machines
// that already have it installed (e.g. via Creative Cloud), falling
// back to a free Garamond-alike and then a generic serif elsewhere.
export const garamondFontStack =
  '"Adobe Garamond Pro", "EB Garamond", Garamond, Georgia, serif'

// ---------------------------------------------------------
// Global Styles

// The article column's starting width and how far the width slider
// may stretch it: <Main>'s sm:max-w-200 (50rem) or, in the glass
// theme, its wide sm:max-w-290 (72.5rem) minus 2rem of side padding.
// The glass start mirrors --article-max-width in globals.css.
export function articleWidthRem(siteTheme: SiteTheme) {
  return siteTheme === "glass"
    ? { initial: 50, limit: 70.5 }
    : { initial: 42, limit: 50 }
}

export const toolbarButton =
  "flex items-center justify-center rounded-lg border border-gray-300 bg-gray-50 p-2 text-gray-600 hover:bg-gray-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"

const interactiveSurface =
  "rounded-xl border-gray-300 transition-all duration-300 ease-in-out hover:bg-violet-100 hover:duration-200 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-violet-950/50 glass:glass-surface glass:rounded-[22px] glass:hover:bg-(--glass-surface-hover)"

export const containerOutline = `border px-4 pt-3 pb-3.5 ${interactiveSurface}`

export const cardDecoration = `border-2 px-4.5 pt-3 pb-3.5 shadow-md hover:shadow-xl ${interactiveSurface}`

export type ArticleCategoryKey =
  | "baduk"
  | "software"
  | "other"

export const articleCategoryColors: Record<
  ArticleCategoryKey,
  string
> = {
  baduk: "oklch(79.5% 0.184 86.047)",
  software: "oklch(66.6% 0.179 58.318)",
  other: "var(--article-category-other)",
}

// Every category `tags` belongs to — an article tagged "baduk",
// "software", and "others" all at once belongs to all three. An
// article matching none of them falls back to "other".
export function articleCategories(
  tags: string[],
): ArticleCategoryKey[] {
  const categories: ArticleCategoryKey[] = []
  if (tags.includes("baduk")) categories.push("baduk")
  if (tags.includes("software")) categories.push("software")
  if (tags.includes("others") || tags.includes("other"))
    categories.push("other")
  return categories.length > 0 ? categories : ["other"]
}

// ---------------------------------------------------------
