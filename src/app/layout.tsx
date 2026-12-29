import type { Metadata } from "next"
import { cookies } from "next/headers"

import "@utils"

import { WithReactChildren } from "@types"

import {
  ARTICLE_CARD_COOKIE,
  articleCardFromCookie,
  articleFlatClass,
  FALLBACK_SITE_THEME,
  homeIntroPreloadScript,
  SITE_THEME_COOKIE,
  siteThemeClass,
  THEME_COOKIE,
  toSiteTheme,
  toThemePreference,
} from "@utils"

import {
  geistMono,
  geistSans,
  interFont,
  latexFont,
  newComputerModernFont,
  spaceGroteskFont,
} from "@styles"
import "@styles"

import { getCurrentPlayer, topLevelMetadata } from "@server"

import { Nav } from "@components/common/nav"
import { Footer } from "@components/common/footer"
import { GlassBackdrop } from "@components/glass/glassBackdrop"
import { CommandPalette } from "@components/common/commandPalette"
import { SkeletonSuspense } from "@components/common/skeletonSuspense"
import { HtmlLangSync } from "@components/common/htmlLangSync"
import { PageViewTracker } from "@components/common/pageViewTracker"
import { ThemeProvider } from "@components/common/themeProvider"
import { ArticleCardProvider } from "@components/common/articleCardProvider"
import { SiteThemeProvider } from "@components/common/siteThemeProvider"
import {
  GoViewerPreferencesProvider,
  toGoViewerPreferences,
} from "@components/goViewer/exports"

export const metadata: Metadata = topLevelMetadata

export default async function RootLayout({
  children,
}: WithReactChildren) {
  const player = await getCurrentPlayer()
  const cookieStore = await cookies()
  const initialSiteTheme =
    toSiteTheme(
      player?.siteTheme ??
        cookieStore.get(SITE_THEME_COOKIE)?.value,
    ) ?? FALLBACK_SITE_THEME
  const initialShowCard =
    player?.articleCard ??
    articleCardFromCookie(
      cookieStore.get(ARTICLE_CARD_COOKIE)?.value,
    )
  const initialTheme =
    toThemePreference(
      player?.theme ?? cookieStore.get(THEME_COOKIE)?.value,
    ) ?? "dark"

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${latexFont.variable} ${newComputerModernFont.variable} ${interFont.variable} ${spaceGroteskFont.variable} h-full antialiased ${siteThemeClass(initialSiteTheme)} ${initialShowCard ? "" : articleFlatClass}`}
    >
      <body className="glass:bg-transparent glass:dark:bg-transparent flex min-h-full flex-col gap-12 bg-gray-50 px-4 py-5.5 text-slate-950 sm:gap-10 dark:bg-slate-950 dark:text-slate-50">
        <GlassBackdrop />
        <script
          dangerouslySetInnerHTML={{
            __html: homeIntroPreloadScript,
          }}
        />
        <ThemeProvider initialTheme={initialTheme}>
          <SiteThemeProvider
            initialSiteTheme={initialSiteTheme}
          >
            <ArticleCardProvider
              initialShowCard={initialShowCard}
            >
              <SkeletonSuspense fallback={null}>
                <HtmlLangSync />
                <CommandPalette />
              </SkeletonSuspense>
              <PageViewTracker />
              <GoViewerPreferencesProvider
                preferences={
                  player
                    ? toGoViewerPreferences({
                        background:
                          player.goViewerBackground,
                        blackStone:
                          player.goViewerBlackStone,
                        whiteStone:
                          player.goViewerWhiteStone,
                        font: player.goViewerFont,
                      })
                    : undefined
                }
              >
                <SkeletonSuspense>
                  <Nav player={player} />
                  {children}
                  <Footer />
                </SkeletonSuspense>
              </GoViewerPreferencesProvider>
            </ArticleCardProvider>
          </SiteThemeProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
