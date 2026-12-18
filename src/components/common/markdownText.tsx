import ReactMarkdown, {
  type Components,
} from "react-markdown"
import remarkBreaks from "remark-breaks"
import remarkGfm from "remark-gfm"

import { ArticleLink } from "@components/articles/articleContent"

const components: Components = {
  a: ({ href, children }) => (
    <ArticleLink href={href ?? "#"}>{children}</ArticleLink>
  ),
  p: ({ children }) => (
    <p className="mt-0 mb-2 last:mb-0">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="mt-0 mb-2 list-disc pl-5 last:mb-0">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mt-0 mb-2 list-decimal pl-5 last:mb-0">
      {children}
    </ol>
  ),
  li: ({ children }) => (
    <li className="my-0.5">{children}</li>
  ),
  code: ({ children }) => (
    <code className="rounded bg-gray-700 px-1 py-0.5 font-mono text-[0.85em] text-gray-100">
      {children}
    </code>
  ),
}

// Strips links down to their plain text — for previews that are
// themselves nested inside a Link (e.g. a store card), where a
// markdown link would render a nested <a>, which is invalid HTML and
// causes a hydration mismatch.
const componentsWithoutLinks: Components = {
  ...components,
  a: ({ children }) => <>{children}</>,
}

type MarkdownTextProps = {
  content: string
  className?: string
  allowLinks?: boolean
  components?: Components
}

export function MarkdownText({
  content,
  className = "",
  allowLinks = true,
  components: overrides,
}: MarkdownTextProps) {
  return (
    <div className={`break-words ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkBreaks, remarkGfm]}
        components={{
          ...(allowLinks
            ? components
            : componentsWithoutLinks),
          ...overrides,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
