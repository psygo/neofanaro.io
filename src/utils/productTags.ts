// Tags that describe a product's format/medium rather than its
// topic — shown in their own row, separate from topic tags.
const FORMAT_TAGS = new Set(["pdf"])

export function splitProductTags(tags: string[]): {
  formatTags: string[]
  topicTags: string[]
} {
  const formatTags = tags.filter((tag) =>
    FORMAT_TAGS.has(tag.toLowerCase()),
  )
  const topicTags = tags.filter(
    (tag) => !FORMAT_TAGS.has(tag.toLowerCase()),
  )
  return { formatTags, topicTags }
}
