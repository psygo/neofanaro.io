"use client"

import { ArticleProps } from "@types"

import { Article } from "@components/articles/article"
import {
  ArticleParagraph,
  ArticleSection,
} from "../articleContent"

export function CrossLang({ article }: ArticleProps) {
  return (
    <Article article={article}>
      <ArticleSection>
        <ArticleParagraph>
          CrossLang - A crosswords app for all languages
        </ArticleParagraph>
      </ArticleSection>
    </Article>
  )
}
