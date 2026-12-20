import Image from "next/image"

import {
  articleCategoryBorderBackground,
  cardDecoration,
} from "@styles"

import { ArticleWithVotes, WithReactChildren } from "@types"

import { useLang } from "@hooks/useLang"
import { localizedText } from "@utils"

// import { CountryFlag } from "@components/common/countryFlag"

import { useSiteTheme } from "../common/siteThemeProvider"
import { LangLink } from "../common/langLink"
import { VoteButtons } from "./voteButtons"
import {
  ArticleDate,
  ArticleLangs,
  ArticleSeriesLabels,
  ArticleTags,
  ArticleViews,
} from "./articleTitleSection"

export type ArticleCardProps = {
  post: ArticleWithVotes
}

export function ArticleCard({ post }: ArticleCardProps) {
  const lang = useLang()
  const { siteTheme } = useSiteTheme()

  const categoryBackground =
    articleCategoryBorderBackground(post.tags)
  const borderWidth = siteTheme === "neobrutalist" ? 10 : 7

  const title = localizedText(
    post.titleEn,
    post.titlePt,
    lang,
  )

  return (
    <div className="flex flex-col gap-1.5">
      <LangLink
        href={`/articles/${post.path}`}
        className="block w-full"
      >
        <div
          style={{ borderLeftWidth: 0 }}
          className={`neo:rounded-none neo:border-[3px] neo:border-black neo:bg-white neo:shadow-[6px_6px_0_0_#000] neo:transition-[transform,box-shadow] neo:duration-150 neo:ease-linear neo:hover:translate-x-0.75 neo:hover:translate-y-0.75 neo:hover:bg-white neo:hover:shadow-[2px_2px_0_0_#000] neo:dark:border-white neo:dark:bg-slate-900 neo:dark:shadow-[6px_6px_0_0_#fff] neo:dark:hover:bg-slate-900 neo:dark:hover:shadow-[2px_2px_0_0_#fff] article-card relative flex flex-col gap-4 overflow-hidden sm:flex-row ${cardDecoration}`}
        >
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0"
            style={{
              width: borderWidth,
              background: categoryBackground,
            }}
          />
          <div className="relative flex min-w-0 flex-1 flex-col gap-3">
            <ArticleTitle>{title}</ArticleTitle>
            <ArticleSeriesLabels series={post.series} />
            <div className="flex flex-wrap items-center gap-3">
              <ArticleViews
                views={post.views}
                className="flex gap-1 text-sm font-bold text-slate-700 dark:text-slate-300"
              />
              <ArticleTags tags={post.tags} />
              <ArticleLangs langs={post.langs} />
            </div>
            <div className="flex items-center gap-2">
              <ArticleDate
                date={new Date(post.date)}
                className="text-sm font-semibold text-slate-500 dark:text-slate-400"
              />
              <VoteButtons
                upvotes={post.upvotes}
                downvotes={post.downvotes}
                myVote={post.myVote}
                readOnly
              />
            </div>
            <ArticleDescription>
              {localizedText(
                post.descriptionEn,
                post.descriptionPt,
                lang,
              )}
            </ArticleDescription>
          </div>
          {post.thumbnailSrc && (
            <ArticleThumbnail src={post.thumbnailSrc} />
          )}
        </div>
      </LangLink>
    </div>
  )
}

function ArticleThumbnail({ src }: { src: string }) {
  return (
    <div className="neo:rounded-none relative order-first aspect-2/1 w-full shrink-0 overflow-hidden rounded-lg sm:order-last sm:aspect-square sm:w-32 sm:self-center">
      <Image
        src={src}
        alt=""
        fill
        sizes="(min-width: 640px) 128px, 100vw"
        className="object-cover"
      />
    </div>
  )
}

function ArticleTitle({ children }: WithReactChildren) {
  return (
    <h2 className="neo:uppercase neo:tracking-normal glass:font-bold glass:tracking-normal text-2xl font-extrabold tracking-wide">
      {children}
    </h2>
  )
}

function ArticleDescription({
  children,
}: WithReactChildren) {
  return (
    <p className="text-sm text-slate-700 dark:text-slate-300">
      {children}
    </p>
  )
}
