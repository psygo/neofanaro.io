import { ArticleProps } from "@types"

import { Article } from "@components/articles/article"
import {
  ArticleImageWithLegend,
  ArticleLink,
  ArticleParagraph,
  ArticleSection,
  ImageLegend,
} from "../articleContent"

export function CrossLang({ article }: ArticleProps) {
  return (
    <Article article={article}>
      <ArticleSection>
        <ArticleImageWithLegend
          src="/articles/cross-lang/crosslang_1.png"
          width={600}
        >
          <ImageLegend>
            <ArticleLink href="https://play.google.com/store/apps/details?id=com.crosshanzi.psygo">
              CrossLang on the Google Play Store.
            </ArticleLink>
          </ImageLegend>
        </ArticleImageWithLegend>
        <ArticleParagraph>
          After{" "}
          <ArticleLink internal href="">
            Lang101
          </ArticleLink>
          , I wanted to try my hand at something a bit
          simpler in terms of idea and UI/UX design. So I
          created an crosswords app this time.
        </ArticleParagraph>
        <ArticleImageWithLegend
          src="/articles/cross-lang/01-home.png"
          width={300}
        >
          <ImageLegend>The Home page.</ImageLegend>
        </ArticleImageWithLegend>
        <ArticleParagraph>
          Just like Lang101, the app is generalized to many
          languages, through many different ones as well,
          meaning you could learn, for example, Japanese in
          English or Portuguese. On the top-right most
          pages, you&apos;re able to set your target and
          prompt languages.
        </ArticleParagraph>
        <ArticleParagraph>
          The &quot;Learn Path&quot; page is probably my
          favorite for this app, and it can also be accessed
          through the{" "}
          <ArticleLink href="https://crosshanzi.expo.app/">
            web interface
          </ArticleLink>
          . It follows the Duolingo rationale, but I find it
          way more objective and pragmatic. Progress is
          really tangible there.
        </ArticleParagraph>
        <ArticleImageWithLegend
          src="/articles/cross-lang/03-learn.png"
          width={300}
        >
          <ImageLegend>The Learn Path.</ImageLegend>
        </ArticleImageWithLegend>
        <ArticleParagraph>
          All of the content for this app was created
          through AI, but, as far as I&apos;ve been able to
          test, it all feels incredibly natural. The home
          page, where you get a generated crossword puzzle
          based on a set of preferences, was done
          algorithmically on top the AI-generated content
          database, which is, in the end, not too different
          from what you would get if all had been done by
          humans. The generated puzzles are another
          highlight to the app, as they also do feel very
          natural and productive.
        </ArticleParagraph>
        <ArticleParagraph>
          Anyway, try the app out and let me know what you
          think!
        </ArticleParagraph>
        <ArticleImageWithLegend
          src="/articles/cross-lang/02-play.png"
          width={300}
        >
          <ImageLegend>The Play page.</ImageLegend>
        </ArticleImageWithLegend>
      </ArticleSection>
    </Article>
  )
}
