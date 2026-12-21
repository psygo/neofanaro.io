"use client"

import {
  useEffect,
  useState,
  type CSSProperties,
} from "react"

import { ArticleWithComments } from "@types"

import { useLang } from "@hooks"

import {
  glassArticleWidthRem,
  glassMainMaxWidthRem,
  mainMaxWidthRem,
} from "@styles"

import { localizedText } from "@utils"

import { useSiteTheme } from "../common/siteThemeProvider"
import { ArticleComments } from "./articleComments"
// import { ArticleProgressBar } from "./articleProgressBar"
import { ArticleViewTracker } from "./articleViewTracker"
import { ArticleVoteWidget } from "./articleVoteWidget"
import { ArticleWidthSlider } from "./articleWidthSlider"
import {
  ArticleDate,
  ArticleLangs,
  ArticleSeriesLabels,
  ArticleTags,
  ArticleTitle,
  ArticleTitleSection,
  ArticleViews,
} from "./articleTitleSection"

type ArticleProps = {
  article: ArticleWithComments
  children: React.ReactNode
}

// An article's own default width outside the glass theme, which
// fills its column — the slider below lets it stretch up to that.
const DEFAULT_MAX_WIDTH_REM = 42

export function Article({
  article,
  children,
}: ArticleProps) {
  const lang = useLang()
  const { siteTheme } = useSiteTheme()
  const [maxWidth, setMaxWidth] = useState<number | null>(
    null,
  )
  const [isDragging, setIsDragging] = useState(false)

  const articleLang =
    lang === "pt" && article.langs.includes("pt")
      ? "pt-br"
      : "en-us"

  const fontClasses: Record<string, string> = {
    latex: "font-latex",
    newcm: "font-new-computer-modern",
    garamond: "font-garamond",
  }
  const fontClass =
    fontClasses[article.currentPlayer?.articleFont ?? ""] ??
    "font-geist"

  const fontSizeClasses: Record<string, string> = {
    small: "prose-sm",
    large: "prose-lg",
  }
  const fontSizeClass =
    fontSizeClasses[
      article.currentPlayer?.articleFontSize ?? ""
    ] ?? ""

  // On a fresh load (not a client-side nav), the App Router's own
  // scroll restoration resets scroll to the top during hydration,
  // clobbering the browser's native scroll-to-#hash — so it has to
  // be redone manually once that settles.
  useEffect(() => {
    if (!window.location.hash) return
    const id = decodeURIComponent(
      window.location.hash.slice(1),
    )
    document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <article
      lang={articleLang}
      className={`prose dark:prose-invert go-diagram-scope article-width glass:glass-surface mx-auto w-full max-w-(--article-max-width) min-w-0 border-r-2 transition-colors duration-150 sm:px-2 ${fontClass} ${fontSizeClass} ${isDragging ? "border-r-slate-300 dark:border-r-slate-600" : "border-r-transparent"}`}
      style={
        maxWidth === null
          ? undefined
          : ({
              "--article-max-width": `${maxWidth}rem`,
            } as CSSProperties)
      }
    >
      <ArticleViewTracker path={article.path} />
      {/* <ArticleProgressBar /> */}
      <ArticleTitleSection>
        <div className="mb-5 flex items-center justify-between gap-20">
          <ArticleTitle>
            {localizedText(
              article.titleEn,
              article.titlePt,
              lang,
            )}
          </ArticleTitle>
          <ArticleWidthSlider
            maxWidth={
              maxWidth ??
              (siteTheme === "glass"
                ? glassArticleWidthRem
                : DEFAULT_MAX_WIDTH_REM)
            }
            limit={
              siteTheme === "glass"
                ? glassMainMaxWidthRem
                : mainMaxWidthRem
            }
            setMaxWidth={setMaxWidth}
            setIsDragging={setIsDragging}
          />
        </div>
        <ArticleViews views={article.views || 0} />
        <ArticleDate date={new Date(article.date)} />
        {article.series.length > 0 && (
          <div className="pb-1">
            <ArticleSeriesLabels series={article.series} />
          </div>
        )}
        <div className="flex flex-wrap items-center gap-3">
          <ArticleTags tags={article.tags} />
          <ArticleLangs langs={article.langs} />
        </div>
        <div className="mt-1">
          <ArticleVoteWidget articleId={article.id} />
        </div>
      </ArticleTitleSection>
      {children}
      <ArticleComments
        articleId={article.id}
        articlePath={article.path}
        initialComments={article.comments}
        initialCurrentPlayer={article.currentPlayer}
      />
    </article>
  )
}
