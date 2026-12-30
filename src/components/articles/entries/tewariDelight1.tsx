import { ArticleProps } from "@types"

import { Article } from "@components/articles/article"
import {
  ArticleLink,
  ArticleParagraph,
  ArticleSection,
  ArticleYouTubeIframe,
} from "../articleContent"

export function TewariDelight1({ article }: ArticleProps) {
  return (
    <Article article={article}>
      <ArticleSection>
        <ArticleParagraph>
          Many months ago, I published the{" "}
          <ArticleLink href="/articles/tewari-delight-2">
            Broken Keima = Empty Triangle? | Tewari Delight
            #2
          </ArticleLink>{" "}
          article. Now this post is just a filler to plug in
          the gap of starting at volume two in the series.
        </ArticleParagraph>
        <ArticleYouTubeIframe
          src="https://www.youtube.com/embed/c3GU2td0To8"
          title="Go with Fanaro - Intro to Ponnukis | Tewari Delight #1"
        />
        <ArticleYouTubeIframe
          src="https://www.youtube.com/embed/m0iO3OkbQik"
          title="Go with Fanaro - Is a Broken Keima Equivalent to an Empty Triangle? | Tewari Delight #2 | Go Magic #2"
        />
      </ArticleSection>
    </Article>
  )
}
