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
  SITE_THEME_STORAGE_KEY,
  siteThemes,
  toSiteTheme,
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
  initialSiteTheme?: SiteTheme
}

// Mirrors <ThemeProvider>, but for the site's visual theme
// (colors/shapes) instead of light/dark mode — toggles a
// `theme-<name>` class on <html> that the `neo:` (etc.) Tailwind
// variants in globals.css key off of. Signed-in players get their
// choice server-rendered via `initialSiteTheme` (see the blocking
// script in layout.tsx for the no-flash version); signed-out
// visitors fall back to localStorage.
export function SiteThemeProvider({
  initialSiteTheme,
  children,
}: SiteThemeProviderProps) {
  const [siteTheme, setSiteThemeState] =
    useState<SiteTheme>(
      initialSiteTheme ?? FALLBACK_SITE_THEME,
    )

  // Re-runs when signing in or out: the server re-renders <html>'s
  // className, which wipes the theme class set from here, so the
  // state is resynced and the class below is reapplied.
  useEffect(() => {
    const next =
      initialSiteTheme ??
      toSiteTheme(
        window.localStorage.getItem(SITE_THEME_STORAGE_KEY),
      ) ??
      FALLBACK_SITE_THEME
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing from an external system (localStorage) when the signed-in player changes, the sanctioned use case for this pattern
    setSiteThemeState(next)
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
    window.localStorage.setItem(
      SITE_THEME_STORAGE_KEY,
      theme,
    )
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
