import type { ArticleWithVotes } from "@types"

export function normalizeSearchText(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
}

export function matchesSearch(
  query: string,
  ...fields: string[]
): boolean {
  const haystack = normalizeSearchText(fields.join(" "))
  return normalizeSearchText(query)
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word))
}

export function articleMatchesSearch(
  article: ArticleWithVotes,
  query: string,
): boolean {
  return matchesSearch(
    query,
    article.titleEn,
    article.titlePt,
    article.descriptionEn,
    article.descriptionPt,
    article.tags.join(" "),
  )
}
