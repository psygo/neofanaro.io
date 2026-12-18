"use client"

import { createContext, useContext, useMemo } from "react"
import type { Components } from "react-markdown"

import { ArticleLink } from "@components/articles/articleContent"
import { LangLink } from "@components/common/langLink"
import { MarkdownText } from "@components/common/markdownText"

export type MentionableAuthor = { id: number; name: string }

const MentionableAuthorsContext = createContext<
  MentionableAuthor[]
>([])

export const MentionableAuthorsProvider =
  MentionableAuthorsContext.Provider

const PLAYER_HREF = /^\/player\/\d+$/

const escapeRegExp = (text: string) =>
  text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

const escapeLinkText = (text: string) =>
  text.replace(/[[\]\\]/g, "\\$&")

function linkMentions(
  content: string,
  authors: MentionableAuthor[],
) {
  const byName = new Map(
    authors
      .filter((author) => author.name)
      .map((author) => [author.name.toLowerCase(), author]),
  )
  if (byName.size === 0) return content

  const names = [...byName.keys()]
    .sort((a, b) => b.length - a.length)
    .map(escapeRegExp)
    .join("|")
  const mention = new RegExp(
    `(^|[^\\p{L}\\p{N}_@])@(${names})(?![\\p{L}\\p{N}_])`,
    "giu",
  )

  return content.replace(mention, (_, before, name) => {
    const author = byName.get(name.toLowerCase())!
    return `${before}[${escapeLinkText(`@${name}`)}](/player/${author.id})`
  })
}

const components: Components = {
  a: ({ href, children }) =>
    href && PLAYER_HREF.test(href) ? (
      <LangLink
        href={href}
        className="font-semibold text-purple-700 no-underline hover:underline dark:text-purple-400"
      >
        {children}
      </LangLink>
    ) : (
      <ArticleLink href={href ?? "#"}>
        {children}
      </ArticleLink>
    ),
}

export function CommentMarkdown({
  content,
}: {
  content: string
}) {
  const authors = useContext(MentionableAuthorsContext)
  const linked = useMemo(
    () => linkMentions(content, authors),
    [content, authors],
  )

  return (
    <MarkdownText
      content={linked}
      components={components}
      className="text-sm hyphens-auto text-slate-700 dark:text-slate-300"
    />
  )
}
