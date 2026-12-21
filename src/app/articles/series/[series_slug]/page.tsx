import { get_series_with_articles } from "@actions"

import { Main } from "@components/common/main"
import { CpiSuspense } from "@components/common/cpiSuspense"
import { SeriesPage } from "@components/articles/seriesPage"

type Props = {
  params: Promise<{ series_slug: string }>
}

export default async function Series({ params }: Props) {
  const { series_slug } = await params

  const series = await get_series_with_articles(series_slug)

  return (
    <Main wide>
      <CpiSuspense>
        {series ? <SeriesPage series={series} /> : <></>}
      </CpiSuspense>
    </Main>
  )
}
