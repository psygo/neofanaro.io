import { ArticleProps } from "@types"

import { Article } from "@components/articles/article"
import {
  ArticleBlockQuote,
  ArticleImageWithLegend,
  ArticleLink,
  ArticleParagraph,
  ArticleSection,
  ImageLegend,
} from "../articleContent"
import { ArticlePDFViewer } from "@components/articles/articlePDFViewer"

export function Haengma4({ article }: ArticleProps) {
  return (
    <Article article={article}>
      <ArticleSection>
        <ArticleParagraph>
          A few months ago, I shared here{" "}
          <ArticleLink internal href="/articles/haengma3">
            my edition of Haengma 3
          </ArticleLink>
          . Now I share my edition of of the respective 4th
          volume in the series, the other relevant one, the
          first two being too easy or not so important when
          it comes to the concept of haengma itself.
        </ArticleParagraph>
        <ArticleImageWithLegend
          src="/articles/haengma4/haengma4.png"
          height={100}
          width={300}
          className="rounded-lg"
        >
          <ImageLegend>
            Haengma 행마 4, from{" "}
            <ArticleLink href="https://joyschooledu.com/shop/item.php?it_id=1751265385">
              Joy School
            </ArticleLink>
            .
          </ImageLegend>
        </ArticleImageWithLegend>
        <ArticleParagraph>
          Just one note about piracy and why I&apos;m
          sharing the whole book... I do it because I&apos;m
          huge fan of it first and foremost. And hopefully
          through these posts people will be able to become
          fans as well, and if they feel ethical, then they
          will buy the product in the end. That&apos;s what
          I actually do for what I&apos;m able to get for
          free and end up liking.{" "}
        </ArticleParagraph>
        <ArticleBlockQuote>
          You can find the answers to all the problems{" "}
          <ArticleLink href="https://drive.google.com/file/d/1dnAVBmcBz3dOtgxLYvJ6XPSf8XjQMRp7/view?usp=drive_link">
            here
          </ArticleLink>
          .
        </ArticleBlockQuote>
        <ArticleParagraph>
          And, if Joy School takes a note from many Western
          companies which struggled with piracy, then it
          would recognize this as helpful publicity,
          otherwise pretty much nobody in the West would
          have known about them.
        </ArticleParagraph>
        <ArticleBlockQuote>
          My book was programmatically created here:{" "}
          <ArticleLink href="https://github.com/psygo/tsumego_workbooks">
            @psygo/tsumego_workbooks
          </ArticleLink>
          .
        </ArticleBlockQuote>
        <ArticlePDFViewer src="/articles/haengma4/haengma_4.pdf" />
      </ArticleSection>
    </Article>
  )
}
