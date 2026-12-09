import type { Metadata } from "next"

import { ArticleWithComments } from "@types"

import { generateArticleMetadataHelper } from "@server"
import { get_article_with_comments } from "@actions"

import { Main } from "@components/common/main"
import { CpiSuspense } from "@components/common/cpiSuspense"

import {
  BestGamesOf2026,
  BestOfFanaroio,
  ChineseYouTubersAutodub,
  ChoChikunAuto,
  ChristmasTsumegos2026,
  DowonPairGo,
  EyeSurgery,
  Gerentia,
  GobanWeb,
  GoHallOfFame,
  GoViewerTest,
  Haengma3,
  Haengma4,
  HowManyGoPositions,
  IngCupSuicide,
  JapaneseYouTubersAutodub,
  KifuBook,
  KoreanYouTubersAutodub,
  Lang101,
  LatexBackgammon,
  LatexShogi,
  LittleKnifeGodBooks,
  Magi,
  MammothsJump,
  MinCJKForGo,
  MyFavoriteManga,
  NewYtdKbdNav,
  ObsBadukCoordinates,
  OkaoigoAiArticles,
  OneYearInAsia,
  PostAiOpeningHierarchy,
  Pumu,
  SampleSizeAndCommonSense,
  SecondBrazilOpen2026,
  Sugeundaesajeon,
  SugeundaesajeonCover,
  SugeundaesajeonGlobal,
  TennozanLeague,
  TewariDelight2,
  TopBlunders,
  WhatIsGoAbout,
  WikipediaBoardGameViewers,
  WikipediaTimeline,
  ZhangqiCheating,
} from "@components/articles/entries/exports"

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

  return (
    <Main>
      <CpiSuspense>
        {article ? (
          whichArticle(article_id, article)
        ) : (
          <></>
        )}
      </CpiSuspense>
    </Main>
  )
}

function whichArticle(
  path: string,
  post: ArticleWithComments,
) {
  switch (path) {
    case "best-of-fanaroio":
      return <BestOfFanaroio article={post} />
    case "best-games-of-2026":
      return <BestGamesOf2026 article={post} />
    case "chinese-youtubers-autodub":
      return <ChineseYouTubersAutodub article={post} />
    case "cho-chikun-auto":
      return <ChoChikunAuto article={post} />
    case "christmas-tsumegos-2026":
      return <ChristmasTsumegos2026 article={post} />
    case "dowon-pairgo":
      return <DowonPairGo article={post} />
    case "eye-surgery":
      return <EyeSurgery article={post} />
    case "gerentia":
      return <Gerentia article={post} />
    case "goban-web":
      return <GobanWeb article={post} />
    case "go-hall-of-fame":
      return <GoHallOfFame article={post} />
    case "go-viewer-test":
      return <GoViewerTest article={post} />
    case "haengma3":
      return <Haengma3 article={post} />
    case "haengma4":
      return <Haengma4 article={post} />
    case "how-many-go-positions":
      return <HowManyGoPositions article={post} />
    case "ing-cup-suicide":
      return <IngCupSuicide article={post} />
    case "japanese-youtubers-autodub":
      return <JapaneseYouTubersAutodub article={post} />
    case "korean-youtubers-autodub":
      return <KoreanYouTubersAutodub article={post} />
    case "kifu-book":
      return <KifuBook article={post} />
    case "lang101":
      return <Lang101 article={post} />
    case "latex-backgammon":
      return <LatexBackgammon article={post} />
    case "latex-shogi":
      return <LatexShogi article={post} />
    case "little-knife-god-books":
      return <LittleKnifeGodBooks article={post} />
    case "magi":
      return <Magi article={post} />
    case "mammoths-jump":
      return <MammothsJump article={post} />
    case "min-cjk-for-go":
      return <MinCJKForGo article={post} />
    case "my-favorite-manga":
      return <MyFavoriteManga article={post} />
    case "new-ytd-kbd-nav":
      return <NewYtdKbdNav article={post} />
    case "obs-baduk-coordinates":
      return <ObsBadukCoordinates article={post} />
    case "okaoigo-ai-articles":
      return <OkaoigoAiArticles article={post} />
    case "one-year-in-asia":
      return <OneYearInAsia article={post} />
    case "post-ai-opening-hierarchy":
      return <PostAiOpeningHierarchy article={post} />
    case "pumu":
      return <Pumu article={post} />
    case "second-brazil-open-2026":
      return <SecondBrazilOpen2026 article={post} />
    case "sample-size-and-common-sense":
      return <SampleSizeAndCommonSense article={post} />
    case "sugeundaesajeon":
      return <Sugeundaesajeon article={post} />
    case "sugeundaesajeon-cover":
      return <SugeundaesajeonCover article={post} />
    case "sugeundaesajeon-global":
      return <SugeundaesajeonGlobal article={post} />
    case "tennozan-league":
      return <TennozanLeague article={post} />
    case "tewari-delight-2":
      return <TewariDelight2 article={post} />
    case "top-blunders":
      return <TopBlunders article={post} />
    case "what-is-go-about":
      return <WhatIsGoAbout article={post} />
    case "wikipedia-timeline":
      return <WikipediaTimeline article={post} />
    case "wikipedia-board-game-viewers":
      return <WikipediaBoardGameViewers article={post} />
    case "zhangqi-cheating":
      return <ZhangqiCheating article={post} />
    default:
      return <></>
  }
}
