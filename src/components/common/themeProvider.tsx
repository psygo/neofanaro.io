"use client"

import { useEffect } from "react"

import {
  ThemeProvider as NextThemesProvider,
  useTheme,
} from "next-themes"

import { ThemePreference, WithReactChildren } from "@types"

import { saveThemeCookie, THEME_COOKIE } from "@utils"

type ThemeProviderProps = WithReactChildren & {
  initialTheme: ThemePreference
}

export function ThemeProvider({
  children,
  initialTheme,
}: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme={initialTheme}
      enableSystem
    >
      <ThemeSync initialTheme={initialTheme} />
      {children}
    </NextThemesProvider>
  )
}

// Applies the server-resolved theme mode (the player's setting,
// else the saved cookie) on mount and whenever it changes — i.e.
// on signing in or out — so it follows the player across devices
// instead of each browser keeping its own localStorage value.
function ThemeSync({
  initialTheme,
}: {
  initialTheme: ThemePreference
}) {
  const { setTheme } = useTheme()

  useEffect(() => {
    setTheme(initialTheme)
    saveThemeCookie(THEME_COOKIE, initialTheme)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialTheme])

  return null
}
