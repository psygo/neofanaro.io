import type { Metadata } from "next"

import { generateArticleMetadataHelper } from "@server"
import { get_article_with_comments } from "@actions"

import { Main } from "@components/common/main"
import { SkeletonSuspense } from "@components/common/skeletonSuspense"
import { loadArticleComponent } from "@components/articles/entries/registry"

type ArticlePageProps = {
  params: Promise<{ article_id: string }>
  searchParams: Promise<{ lang?: string }>
}

export async function generateMetadata({
  params,
  searchParams,
}: ArticlePageProps): Promise<Metadata> {
  const { article_id } = await params
  const { lang } = await searchParams

  return generateArticleMetadataHelper(article_id, lang)
}

export default async function ArticlePage({
  params,
}: ArticlePageProps) {
  const { article_id } = await params

  const article =
    await get_article_with_comments(article_id)

  const ArticleComponent = article
    ? await loadArticleComponent(article_id)
    : undefined

  return (
    <Main wide>
      <SkeletonSuspense>
        {article && ArticleComponent ? (
          <ArticleComponent article={article} />
        ) : (
          <></>
        )}
      </SkeletonSuspense>
    </Main>
  )
}
