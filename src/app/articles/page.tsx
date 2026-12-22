import { get_articles } from "@actions"

import { ArticlesProvider } from "@providers"

import { Main } from "@components/common/main"
import { ArticlesSection } from "@components/articles/articlesSection"
import { SkeletonSuspense } from "@components/common/skeletonSuspense"

type Props = {
  searchParams: Promise<{ draft?: string; lang?: string }>
}

export default async function Articles({
  searchParams,
}: Props) {
  const { draft } = await searchParams
  // "?draft" alone (no "=true") still means true — Next hands that
  // through as an empty string, not undefined, so only an explicit
  // "false" should actually disable it. "?draft=only" means drafts
  // exclusively, instead of drafts plus regular articles.
  const includeDrafts: boolean | "only" =
    draft === "only"
      ? "only"
      : draft !== undefined && draft !== "false"
  const articles = await get_articles(
    undefined,
    includeDrafts,
  )

  return (
    <Main wide>
      <SkeletonSuspense>
        <ArticlesProvider initialArticles={articles || []}>
          <ArticlesSection />
        </ArticlesProvider>
      </SkeletonSuspense>
    </Main>
  )
}
