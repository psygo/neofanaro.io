import { ArticleProps } from "@types"

import { Article } from "@components/articles/article"
import {
  ArticleImageWithLegend,
  ArticleLink,
  ArticleParagraph,
  ArticleSection,
  ImageLegend,
} from "../articleContent"

export function PokemonIgo({ article }: ArticleProps) {
  return (
    <Article article={article}>
      <ArticleSection>
        <ArticleParagraph>
          Following my article on{" "}
          <ArticleLink href="/articles/punigo">
            Punigo
          </ArticleLink>
          , now I share another game I found out during my{" "}
          <ArticleLink
            internal
            href="/articles/one-year-in-asia"
          >
            On Year Stay in Asia Studying Go
          </ArticleLink>
          :{" "}
          <ArticleLink href="https://igo9x9.github.io/sikatsu/">
            Pokémon Igo
          </ArticleLink>
          . I actually don&apos;t know the official name for
          it, the project&apos;s name on Github seems to be
          &quot;sikatsu&quot; (
          <ArticleLink href="https://github.com/igo9x9/sikatsu">
            @igo9x9/sikatsu
          </ArticleLink>{" "}
          ), which means &quot;Life and Death&quot; in
          Japanese.
        </ArticleParagraph>
        <ArticleParagraph>
          In the game, the Pokémon you find are replaced by
          tsumegos, which seems fitting since Pokémon is an
          abbreviation of &quot;pocket monster&quot;. And,
          as expected, the tsumegos do get harder, as you
          move forward in the game.
        </ArticleParagraph>
        <ArticleImageWithLegend
          src="/articles/pokemon-igo/pokemon_igo_1.png"
          width={400}
        >
          <ImageLegend>
            The looks of the Pokémon Igo game.
          </ImageLegend>
        </ArticleImageWithLegend>
        <ArticleImageWithLegend
          src="/articles/pokemon-igo/pokemon_igo_2.png"
          width={400}
        >
          <ImageLegend>A tsumego as a pokémon.</ImageLegend>
        </ArticleImageWithLegend>
      </ArticleSection>
    </Article>
  )
}
