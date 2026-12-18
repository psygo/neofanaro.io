"use client"

import Link from "next/link"

import { PopularArticlesByCategory } from "@actions"

import { ArticleWithVotes } from "@types"

import { useLang } from "@hooks/useLang"

import { articleCategoryColor } from "@styles"

import { localizedText } from "@utils"

import {
  ArticleCard,
  ArticleThumbnailBackdrop,
} from "@components/articles/articleCard"
import {
  ArticleDate,
  ArticleViews,
} from "@components/articles/articleTitleSection"
import { LangLink } from "@components/common/langLink"
import {
  GlassSectionHeader,
  GlassSectionLink,
} from "@components/glass/glassSectionHeader"

type PopularArticlesSectionProps = {
  articles: PopularArticlesByCategory
  // Section number in the glass theme's home page sequence.
  index?: string
}

export function PopularArticlesSection({
  articles,
  index,
}: PopularArticlesSectionProps) {
  return (
    <>
      <DefaultPopularArticles articles={articles} />
      <GlassPopularArticles
        articles={articles}
        index={index}
      />
    </>
  )
}

function DefaultPopularArticles({
  articles,
}: PopularArticlesSectionProps) {
  const lang = useLang()

  return (
    <section className="glass:hidden flex flex-col items-center gap-6">
      <h2 className="mb-4 text-3xl font-black">
        {lang === "pt"
          ? "Artigos Populares"
          : "Popular Articles"}
      </h2>
      <PopularArticlesCategory
        title="Baduk"
        tag="baduk"
        color={articleCategoryColor(["baduk"])}
        posts={articles.baduk}
      />
      <PopularArticlesCategory
        title="Software"
        tag="software"
        color={articleCategoryColor(["software"])}
        posts={articles.software}
      />
      <PopularArticlesCategory
        title={lang === "pt" ? "Outros" : "Others"}
        tag="others"
        color={articleCategoryColor([])}
        posts={articles.other}
      />
    </section>
  )
}

type PopularArticlesCategoryProps = {
  title: string
  tag: string
  color: string
  posts: ArticleWithVotes[]
}

function PopularArticlesCategory({
  title,
  tag,
  color,
  posts,
}: PopularArticlesCategoryProps) {
  if (posts.length === 0) return null

  return (
    <div className="flex w-full flex-col gap-3">
      <Link
        href={`/articles?tags=${encodeURIComponent(tag)}`}
        className="flex w-fit items-center gap-2 text-lg font-bold no-underline hover:underline"
      >
        <span
          className="size-2.5 rounded-full"
          style={{ backgroundColor: color }}
        />
        <h3>{title}</h3>
      </Link>
      <div className="flex flex-col gap-3">
        {posts.map((post) => (
          <ArticleCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  )
}

// ---------------------------------------------------------
// Glass theme: one grid, each card labelled with its category

function GlassPopularArticles({
  articles,
  index,
}: PopularArticlesSectionProps) {
  const lang = useLang()

  const categories = [
    {
      title: "Baduk",
      tags: ["baduk"],
      posts: articles.baduk,
    },
    {
      title: "Software",
      tags: ["software"],
      posts: articles.software,
    },
    {
      title: lang === "pt" ? "Outros" : "Others",
      tags: [],
      posts: articles.other,
    },
  ]

  // An article can belong to several categories; in one flat grid
  // it should appear once, under the first category that lists it.
  const cards = categories
    .flatMap((category) =>
      category.posts.map((post) => ({ post, category })),
    )
    .filter(
      ({ post }, i, all) =>
        all.findIndex(
          (card) => card.post.id === post.id,
        ) === i,
    )

  return (
    <section className="glass:flex hidden flex-col gap-7">
      <GlassSectionHeader
        index={index}
        iconSrc="/nav/book.svg"
        eyebrow={lang === "pt" ? "Escrita" : "Writing"}
        title={
          lang === "pt"
            ? "Artigos populares"
            : "Popular articles"
        }
        action={
          <GlassSectionLink href="/articles">
            {lang === "pt"
              ? "Todos os artigos →"
              : "All articles →"}
          </GlassSectionLink>
        }
      />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-4">
        {cards.map(({ post, category }) => (
          <GlassArticleCard
            key={post.id}
            post={post}
            category={category.title}
            color={articleCategoryColor(category.tags)}
          />
        ))}
      </div>
    </section>
  )
}

type GlassArticleCardProps = {
  post: ArticleWithVotes
  category: string
  color: string
}

function GlassArticleCard({
  post,
  category,
  color,
}: GlassArticleCardProps) {
  const lang = useLang()

  return (
    <LangLink
      href={`/articles/${post.path}`}
      className="glass-surface article-card relative flex h-full flex-col gap-3 overflow-hidden rounded-[22px] p-6.5 text-(--glass-body) transition duration-300 hover:-translate-y-[3px] hover:border-(--glass-label) motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      {post.thumbnailSrc && (
        <ArticleThumbnailBackdrop src={post.thumbnailSrc} />
      )}
      <span className="relative flex items-center gap-2 text-xs tracking-widest text-(--glass-label) uppercase">
        <span
          aria-hidden="true"
          className="size-2 rounded-full"
          style={{ backgroundColor: color }}
        />
        {category}
      </span>
      <h3 className="relative text-xl leading-snug font-semibold text-(--glass-head)">
        {localizedText(post.titleEn, post.titlePt, lang)}
      </h3>
      <p className="relative text-sm leading-normal text-(--glass-muted)">
        {localizedText(
          post.descriptionEn,
          post.descriptionPt,
          lang,
        )}
      </p>
      <div className="relative mt-auto flex items-center gap-3.5 pt-2 text-[13px] text-(--glass-faint)">
        <ArticleDate
          date={new Date(post.date)}
          className="font-normal"
        />
        <ArticleViews
          views={post.views}
          className="font-normal"
        />
      </div>
    </LangLink>
  )
}
