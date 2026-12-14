import { MarkdownText } from "@components/common/markdownText"

export function CommentMarkdown({
  content,
}: {
  content: string
}) {
  return (
    <MarkdownText
      content={content}
      className="text-sm hyphens-auto text-slate-700 dark:text-slate-300"
    />
  )
}
