import { Suspense } from "react"

import {
  get_popular_articles_by_category,
  get_software_work_github_stars,
} from "@actions"

import { Main } from "@components/common/main"
import { PopularArticlesSection } from "@components/home/popularArticlesSection"
import { PresentationSection } from "@components/home/presentationSection"
import { GlassHero } from "@components/home/glassHero"
import { HomeSkeleton } from "@components/home/homeSkeleton"

import { GoProfPresentationSection } from "./teacher/presentation/presentation"
import { SoftwareWorkSection } from "./software/software"

async function HomeSections() {
  const popularArticles =
    await get_popular_articles_by_category()
  const softwareWorkStars =
    await get_software_work_github_stars()

  return (
    <>
      <SoftwareWorkSection
        stars={softwareWorkStars}
        index="01"
      />
      <GoProfPresentationSection index="02" />
      {/* <ArticlesStatsHeader /> */}
      <PopularArticlesSection
        articles={popularArticles}
        index="03"
      />
    </>
  )
}

export default function Home() {
  return (
    <Main wide>
      <Suspense fallback={<HomeSkeleton />}>
        <PresentationSection />
        <GlassHero />
        <HomeSections />
      </Suspense>
    </Main>
  )
}
