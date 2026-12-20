export const THEME_COOKIE = "theme-mode"
export const SITE_THEME_COOKIE = "site-theme"

const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365

export function saveThemeCookie(
  name: string,
  value: string,
) {
  document.cookie = `${name}=${value}; path=/; max-age=${ONE_YEAR_SECONDS}; samesite=lax`
}
