import { ArticleProps } from "@types"

import { Article } from "@components/articles/article"
import {
  ArticleParagraph,
  ArticleSection,
  ArticleLink,
  ArticleImageWithLegend,
  ImageLegend,
  ArticleUnorderedList,
} from "../articleContent"

export function WikipediaBoardGameViewers({
  article,
}: ArticleProps) {
  return (
    <Article article={article}>
      <ArticleSection>
        <ArticleParagraph>
          As a follow-up to my previous article on a{" "}
          <ArticleLink
            internal
            href="/articles/wikipedia-timeline"
          >
            Wikipedia Timeline Rail Component
          </ArticleLink>
          , I&apos;ve been working on a family of new
          components, a set of board game viewers.
        </ArticleParagraph>
        <ArticleParagraph>
          Currently, the featured games are:
        </ArticleParagraph>
        <ArticleUnorderedList>
          <li>Go</li>
          <li>
            From the Chess Family of Games:
            <ArticleUnorderedList>
              <li>Chess</li>
              <li>Shogi</li>
              <li>Xiangqi</li>
              <li>Janggi</li>
            </ArticleUnorderedList>
          </li>
          <li>Checkers</li>
          <li>Backgammon</li>
          <li>Mahjong</li>
        </ArticleUnorderedList>
        <ArticleImageWithLegend
          src="/articles/wikipedia-board-game-viewers/board_game_viewers_examples.png"
          height={100}
          width={600}
        >
          <ImageLegend>
            The board game viewers&apos; examples.
          </ImageLegend>
        </ArticleImageWithLegend>
        <ArticleParagraph>
          Wikipedia limits what we can do with JavaScript
          (JS), unfortunately or not &mdash; their rationale
          is that JS is a big security risk, enabling
          hackers to easily inject malicious code. And,
          without JS, it&apos;s pretty difficult to get a
          board game viewer to work well. We will see if I
          can get around this issue, or the necessary
          permissions to get this going.
        </ArticleParagraph>
        <ArticleParagraph>
          In the meantime, here are some article examples of
          the viewers in action:
        </ArticleParagraph>
        <ArticleUnorderedList>
          <li>
            <ArticleLink href="https://en.wikipedia.org/wiki/Timeline_of_Go">
              Timeline of Go
            </ArticleLink>
          </li>
          <li>
            <ArticleLink href="https://en.wikipedia.org/wiki/Tibetan_Weiqi">
              Tibetan Weiqi
            </ArticleLink>
          </li>
          <li>
            <ArticleLink href="https://en.wikipedia.org/wiki/Climbing_Gold">
              Climbing Gold
            </ArticleLink>
          </li>
          <li>
            <ArticleLink href="https://en.wikipedia.org/wiki/Ko_fight">
              Ko Fight
            </ArticleLink>
          </li>
          <li>
            <ArticleLink href="https://en.wikipedia.org/wiki/User:Fanaro009/Pinwheel_Ko">
              Pinwheel Ko
            </ArticleLink>{" "}
            (Draft)
          </li>
        </ArticleUnorderedList>
        <ArticleParagraph>
          If you wanna keep track of this project, here are
          some useful links:
        </ArticleParagraph>
        <ArticleUnorderedList>
          <li>
            <ArticleLink href="https://github.com/psygo/wikipedia_board_game_viewers">
              @psygo/wikipedia_board_game_viewers
            </ArticleLink>
          </li>
          <li>
            <ArticleLink href="https://en.wikipedia.org/wiki/User:Fanaro009/Pinwheel_Ko">
              Wikipedia &mdash; User:Fanaro009
            </ArticleLink>
          </li>
          <li>
            <ArticleLink href="https://en.wikipedia.org/wiki/User:Fanaro009/Board_game_viewers">
              Wikipedia &mdash; Board Game Viewers -
              Documentation
            </ArticleLink>
          </li>
        </ArticleUnorderedList>
        <ArticleImageWithLegend
          src="/articles/wikipedia-board-game-viewers/board_game_viewers_timeline.png"
          height={100}
          width={600}
        >
          <ImageLegend>
            An example with the Go viewer being used inside
            my Timeline Rail component.
          </ImageLegend>
        </ArticleImageWithLegend>
      </ArticleSection>
    </Article>
  )
}
