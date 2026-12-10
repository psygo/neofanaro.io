import { ComponentType } from "react"

import { ArticleProps } from "@types"

// A handful of older entries don't follow the slug -> camelCase convention
// below (compound words/acronyms that don't capitalize cleanly at a `-`
// boundary: "YouTubers", "PairGo", "CJK", or a file that's plain kebab-case).
// New articles created via the scaffold script never need an entry here.
const fileOverrides: Record<string, string> = {
  "chinese-youtubers-autodub": "chineseYouTubersAutodub",
  "christmas-tsumegos-2026": "christmasTsumego2026",
  "dowon-pairgo": "dowonPairGo",
  "japanese-youtubers-autodub": "japaneseYouTubersAutodub",
  "korean-youtubers-autodub": "koreanYouTubersAutodub",
  "min-cjk-for-go": "minCJKForGo",
  "okaoigo-ai-articles": "okaoigo-ai-articles",
}

function slugToCamelCase(slug: string): string {
  return slug
    .split("-")
    .map((segment, i) =>
      i === 0
        ? segment
        : segment[0].toUpperCase() + segment.slice(1),
    )
    .join("")
}

// Resolves an article's URL path straight to its entry component, using the
// "/public/articles/<slug>" <-> "src/components/articles/entries/<camelCase>.tsx"
// naming convention, instead of a manually maintained switch statement.
export async function loadArticleComponent(
  path: string,
): Promise<ComponentType<ArticleProps> | undefined> {
  const file = fileOverrides[path] ?? slugToCamelCase(path)

  try {
    const entryModule = (await import(
      `./${file}`
    )) as Record<string, unknown>
    return Object.values(
      entryModule,
    )[0] as ComponentType<ArticleProps>
  } catch {
    return undefined
  }
}
