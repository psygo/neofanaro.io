"use client"

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react"

import { SiteTheme, WithReactChildren } from "@types"

import {
  FALLBACK_SITE_THEME,
  SITE_THEME_COOKIE,
  saveThemeCookie,
  siteThemes,
} from "@utils"

type SiteThemeContextValue = {
  siteTheme: SiteTheme
  setSiteTheme: (theme: SiteTheme) => void
}

const SiteThemeContext =
  createContext<SiteThemeContextValue>({
    siteTheme: FALLBACK_SITE_THEME,
    setSiteTheme: () => {},
  })

type SiteThemeProviderProps = WithReactChildren & {
  initialSiteTheme: SiteTheme
}

// Mirrors <ThemeProvider>, but for the site's visual theme
// (colors/shapes) instead of light/dark mode — toggles a
// `theme-<name>` class on <html> that the `neo:` (etc.) Tailwind
// variants in globals.css key off of. The layout resolves
// `initialSiteTheme` on the server (the player's setting, else the
// cookie saved by the last choice, else Glassy) and server-renders
// it, so there's no flash.
export function SiteThemeProvider({
  initialSiteTheme,
  children,
}: SiteThemeProviderProps) {
  const [siteTheme, setSiteThemeState] =
    useState<SiteTheme>(initialSiteTheme)

  // Re-runs when signing in or out: the server re-renders <html>'s
  // className, which wipes the theme class set from here, so the
  // state is resynced and the class below is reapplied.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing from the server-resolved theme when the signed-in player changes, the sanctioned use case for this pattern
    setSiteThemeState(initialSiteTheme)
    saveThemeCookie(SITE_THEME_COOKIE, initialSiteTheme)
  }, [initialSiteTheme])

  useEffect(() => {
    for (const theme of siteThemes) {
      if (theme === "default") continue
      document.documentElement.classList.toggle(
        `theme-${theme}`,
        theme === siteTheme,
      )
    }
  }, [siteTheme, initialSiteTheme])

  function setSiteTheme(theme: SiteTheme) {
    setSiteThemeState(theme)
    saveThemeCookie(SITE_THEME_COOKIE, theme)
  }

  return (
    <SiteThemeContext.Provider
      value={{ siteTheme, setSiteTheme }}
    >
      {children}
    </SiteThemeContext.Provider>
  )
}

export function useSiteTheme(): SiteThemeContextValue {
  return useContext(SiteThemeContext)
}
