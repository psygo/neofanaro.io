import type { SiteTheme } from "@types"

// The single list of site themes — the layout, the provider and
// the profile picker all read it, so adding one is a one-line
// change here (plus its styles).
export const siteThemes: SiteTheme[] = [
  "default",
  "neobrutalist",
  "glass",
]

export const FALLBACK_SITE_THEME: SiteTheme = "glass"

export function toSiteTheme(
  value: string | null | undefined,
): SiteTheme | undefined {
  return siteThemes.find((option) => option === value)
}

// The class on <html> that the `neo:`/`glass:` Tailwind variants in
// globals.css key off of. The default theme has none.
export function siteThemeClass(
  siteTheme: SiteTheme,
): string {
  return siteTheme === "default" ? "" : `theme-${siteTheme}`
}

// The class on <html> that keeps the glass nav and footer hidden
// until the home hero's intro reveals them (see globals.css).
export const heroIntroClass = "hero-intro"

// Inline script that flags the home page before first paint.
export const homeIntroPreloadScript = `if(location.pathname==="/")document.documentElement.classList.add("${heroIntroClass}")`
