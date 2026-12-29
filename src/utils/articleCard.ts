export const ARTICLE_CARD_COOKIE = "article-card"

// The class on <html> that drops the reading box around an article
// (see globals.css).
export const articleFlatClass = "article-flat"

export function articleCardFromCookie(
  value: string | undefined,
): boolean {
  return value !== "off"
}

export function articleCardCookieValue(show: boolean) {
  return show ? "on" : "off"
}
