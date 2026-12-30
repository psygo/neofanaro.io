import { ArticleProps } from "@types"

import { Article } from "@components/articles/article"
import {
  ArticleImageWithLegend,
  ArticleLink,
  ArticleParagraph,
  ArticleSection,
  ImageLegend,
} from "../articleContent"

export function Punigo({ article }: ArticleProps) {
  return (
    <Article article={article}>
      <ArticleSection>
        <ArticleParagraph>
          During my stay in Japan in 2025 to train Go at{" "}
          <ArticleLink href="https://hondojo.com/">
            Hon Dojo
          </ArticleLink>
          , which I describe in briefly in my{" "}
          <ArticleLink
            internal
            href="/articles/one-year-in-asia"
          >
            One Year in Asia Studying Go
          </ArticleLink>{" "}
          article, I came across a game called &quot;Puyu
          Go&quot;, now named{" "}
          <ArticleLink href="https://punigo.app/">
            Punigo
          </ArticleLink>
          .
        </ArticleParagraph>
        <ArticleImageWithLegend
          src="/articles/punigo/punigo_1.png"
          width={500}
        >
          <ImageLegend>
            The Punigo app. Stones link up with animations.
          </ImageLegend>
        </ArticleImageWithLegend>
        <ArticleParagraph>
          That app is explicitly tailored for beginners,
          probably especially children. I quite frankly feel
          the animations are too distracting, and reading
          sequences feels much more difficult when lone
          stones morph into blobs.
        </ArticleParagraph>
        <ArticleParagraph>
          That stone linking feature reminds me of{" "}
          <ArticleLink href="https://store.steampowered.com/app/1264970/The_Conquest_of_Go/">
            The Conquest of Go
          </ArticleLink>
          , on Steam, which is less distracting and lets you
          play on OGS.
        </ArticleParagraph>
        <ArticleImageWithLegend
          src="/articles/punigo/conquest_of_go.png"
          width={500}
        >
          <ImageLegend>
            &quot;The Conquest of Go&quot; on Steam.
          </ImageLegend>
        </ArticleImageWithLegend>
        <ArticleParagraph>
          But, anyways, Punigo is a great resource to the Go
          community, and I bet many kids kept on playing Go
          because of it. In an{" "}
          <ArticleLink
            internal
            href="https://psygo.github.io/fanaro.io/articles/revisao_no_seongho/revisao_no_seongho.html"
          >
            old post from 2017
          </ArticleLink>{" "}
          about a Go school in Korea, I showed how these
          alternative, animated, colorful ways of playing
          made a huge difference for children to continue
          their journey in Go.
        </ArticleParagraph>
      </ArticleSection>
    </Article>
  )
}
