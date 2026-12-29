import { get_articles } from "@actions"

import { getCurrentPlayer } from "@server/auth/session"

import { articleStatusesFromParams } from "@utils"

import { ArticlesProvider } from "@providers"

import { Main } from "@components/common/main"
import { ArticlesSection } from "@components/articles/articlesSection"
import { SkeletonSuspense } from "@components/common/skeletonSuspense"

type Props = {
  searchParams: Promise<{
    status?: string
    draft?: string
    lang?: string
  }>
}

export default async function Articles({
  searchParams,
}: Props) {
  const { status, draft } = await searchParams
  const player = await getCurrentPlayer()
  const isAdmin = Boolean(player?.moderator)
  const articles = await get_articles(
    undefined,
    articleStatusesFromParams(status, draft),
  )

  return (
    <Main wide>
      <SkeletonSuspense>
        <ArticlesProvider initialArticles={articles || []}>
          <ArticlesSection isAdmin={isAdmin} />
        </ArticlesProvider>
      </SkeletonSuspense>
    </Main>
  )
}
