import { ArticleProps } from "@types"

import { Article } from "@components/articles/article"
import {
  ArticleBlockQuote,
  ArticleLink,
  ArticleParagraph,
  ArticleSection,
  ArticleYouTubeIframe,
} from "../articleContent"

export function EthicalSandbagging({
  article,
}: ArticleProps) {
  return (
    <Article article={article}>
      <ArticleSection>
        <ArticleParagraph>
          Sandbagging is not a good thing. I think we can
          start non-controversially there.
        </ArticleParagraph>
        <ArticleParagraph>
          For those of you who don&apos;t know what that
          means, sandbagging is &quot;pretending
          weakness&quot;, used commonly to get some benefit
          in a contest. It&apos;s apparently a much older
          term than I expected, with street thugs using it
          as early as the late 1800s, according to{" "}
          <ArticleLink href="https://www.etymonline.com/word/sandbag">
            Etyonline
          </ArticleLink>
          , an online etymology dictionary.
        </ArticleParagraph>
        <ArticleYouTubeIframe
          src="https://www.youtube.com/embed/hXc7Bpl-snA"
          title="Go with Fanaro - A Greedy Joseki Choice | Ethical Dan+ #2"
        />
        <ArticleParagraph>
          When it comes to Go, sandbagging is usually done
          online by someone wanting easy wins, at the
          expense of unaware weaker players. And by content
          creators trying to develop playthrough series.
        </ArticleParagraph>
        <ArticleParagraph>
          The latter is also frowned upon, and rightfully
          so, since the end result is the same. And
          that&apos;s how and why I ended up creating my
          &quot;ethical&quot; versions of that practice.
        </ArticleParagraph>
        <ArticleParagraph>
          In those series, instead of aiming for the win, we
          only aim at creating the content itself, and
          that&apos;s achieved by offering a draw to my
          opponents, repeatedly. On{" "}
          <ArticleLink href="https://www.foxwq.com/">
            Fox
          </ArticleLink>
          , we only have 3 draw requests per game, so I
          typically only do it when the board overall
          position is clearly in my favor.
        </ArticleParagraph>
        <ArticleParagraph>
          Hopefully, the opponent takes the offer, and then
          I would like to think the experience amounts to a
          teaching game at best. But, of course, there are
          plenty of stubborn and proud players who
          don&apos;t accept the offer, alas, what else can I
          do... &mdash; on the 1 dan Fox account I use for
          creating English videos, out of 50 games, 68% (34)
          were ties, 32% (16) were wins.
        </ArticleParagraph>
        <ArticleParagraph>
          I won&apos;t be here claiming this is actually
          anything ethical. My idea was for it to be{" "}
          <em>more</em>&nbsp;ethical. I think it&apos;s
          self-explanatory that this is already a big
          improvement to bluntly doing a playthrough against
          much weaker opponents.
        </ArticleParagraph>
        <ArticleBlockQuote>
          By the way, my videos in Portuguese now have
          autodubbing, so you can also watch them!
        </ArticleBlockQuote>
        <ArticleYouTubeIframe
          src="https://www.youtube.com/embed/uUbhuinATsk"
          title="Go com Fanaro - Quando ele morre em gote dentro do seu moyo... | Dan+ Ético #11"
        />
      </ArticleSection>
    </Article>
  )
}
