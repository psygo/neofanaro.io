import type { SiteTheme } from "@types"

// The single list of site themes — the layout, the provider and
// the profile picker all read it, so adding one is a one-line
// change here (plus its styles).
export const siteThemes: SiteTheme[] = [
  "default",
  "neobrutalist",
  "glass",
]

export const SITE_THEME_STORAGE_KEY = "site-theme"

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

// Inline script for signed-out visitors, whose choice only lives in
// localStorage — it has to land before first paint, otherwise the
// page flashes back to the fallback theme. Visitors who never
// picked one get FALLBACK_SITE_THEME. It also flags the home page
// so the glass nav stays hidden until the hero has finished animating.
export const siteThemePreloadScript = `try{var t=localStorage.getItem(${JSON.stringify(
  SITE_THEME_STORAGE_KEY,
)});if(${JSON.stringify(siteThemes)}.indexOf(t)<0)t=${JSON.stringify(
  FALLBACK_SITE_THEME,
)};if(t!=="default")document.documentElement.classList.add("theme-"+t);if(location.pathname==="/")document.documentElement.classList.add("hero-intro")}catch(e){}`
