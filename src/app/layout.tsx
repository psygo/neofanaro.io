import type { Metadata } from "next"
import Script from "next/script"

import "@utils"

import { ThemePreference, WithReactChildren } from "@types"

import {
  siteThemeClass,
  siteThemePreloadScript,
  toSiteTheme,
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
import { CpiSuspense } from "@components/common/cpiSuspense"
import { HtmlLangSync } from "@components/common/htmlLangSync"
import { PageViewTracker } from "@components/common/pageViewTracker"
import { ThemeProvider } from "@components/common/themeProvider"
import { SiteThemeProvider } from "@components/common/siteThemeProvider"
import {
  GoViewerPreferencesProvider,
  toGoViewerPreferences,
} from "@components/goViewer/exports"

export const metadata: Metadata = topLevelMetadata

const themePreferences: ThemePreference[] = [
  "light",
  "dark",
  "system",
]

function toThemePreference(
  theme: string,
): ThemePreference | undefined {
  return themePreferences.find((option) => option === theme)
}

export default async function RootLayout({
  children,
}: WithReactChildren) {
  const player = await getCurrentPlayer()
  const initialSiteTheme = player
    ? toSiteTheme(player.siteTheme)
    : undefined

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${latexFont.variable} ${newComputerModernFont.variable} ${interFont.variable} ${spaceGroteskFont.variable} h-full antialiased ${initialSiteTheme ? siteThemeClass(initialSiteTheme) : ""}`}
    >
      <body className="glass:bg-transparent glass:dark:bg-transparent flex min-h-full flex-col gap-12 bg-gray-50 px-4 py-5.5 text-slate-950 sm:gap-10 dark:bg-slate-950 dark:text-slate-50">
        <GlassBackdrop />
        {!player && (
          // A signed-in player's site theme is already applied above,
          // server-rendered — this only covers signed-out visitors,
          // whose preference only lives in localStorage, and needs to
          // land before first paint to avoid a flash back to default.
          // next/script's beforeInteractive strategy (rather than a
          // plain <script> tag) is what Next.js itself recommends for
          // this exact case — React otherwise warns that a <script>
          // rendered by a component never executes when a later
          // client-side update (e.g. router.refresh()) re-inserts it.
          <Script
            id="site-theme-preload"
            strategy="beforeInteractive"
            dangerouslySetInnerHTML={{
              __html: siteThemePreloadScript,
            }}
          />
        )}
        <ThemeProvider
          initialTheme={
            player
              ? toThemePreference(player.theme)
              : undefined
          }
        >
          <SiteThemeProvider
            initialSiteTheme={initialSiteTheme}
          >
            <CpiSuspense>
              <HtmlLangSync />
              <CommandPalette />
            </CpiSuspense>
            <PageViewTracker />
            <GoViewerPreferencesProvider
              preferences={
                player
                  ? toGoViewerPreferences({
                      background: player.goViewerBackground,
                      blackStone: player.goViewerBlackStone,
                      whiteStone: player.goViewerWhiteStone,
                      font: player.goViewerFont,
                    })
                  : undefined
              }
            >
              <CpiSuspense>
                <Nav player={player} />
                {children}
                <Footer />
              </CpiSuspense>
            </GoViewerPreferencesProvider>
          </SiteThemeProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
