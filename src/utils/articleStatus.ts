import type { ArticleStatus } from "@types"

export const articleStatuses: ArticleStatus[] = [
  "published",
  "draft",
  "hidden",
]

export const defaultArticleStatuses: ArticleStatus[] = [
  "published",
]

// `?status=draft,hidden`; the older `?draft` ("true" when bare,
// "only" for drafts alone) still works.
export function articleStatusesFromParams(
  status: string | null | undefined,
  draft: string | null | undefined,
): ArticleStatus[] {
  if (status) {
    const parsed = articleStatuses.filter((s) =>
      status.split(",").includes(s),
    )
    if (parsed.length > 0) return parsed
  }
  if (draft === "only") return ["draft"]
  if (
    draft !== undefined &&
    draft !== null &&
    draft !== "false"
  )
    return ["published", "draft"]
  return defaultArticleStatuses
}

export function sameArticleStatuses(
  a: ArticleStatus[],
  b: ArticleStatus[],
) {
  return (
    a.length === b.length && a.every((s) => b.includes(s))
  )
}
