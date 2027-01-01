import { ArticleProps } from "@types"

import { Article } from "@components/articles/article"
import {
  ArticleImageWithLegend,
  ArticleLink,
  ArticleParagraph,
  ArticleSection,
  ImageLegend,
} from "../articleContent"

export function HealthyGuilt({ article }: ArticleProps) {
  return (
    <Article article={article}>
      <ArticleSection>
        <ArticleParagraph>
          Many years ago, in 2017,{" "}
          <ArticleLink
            href="https://psygo.github.io/fanaro.io/articles/on_korea/on_korea.html"
            internal
          >
            I discussed a little bit about shame
          </ArticleLink>{" "}
          and how it can spiral in a negative way, in a
          feedback loop, bouncing back from the ashamed
          person to the shamer, making the
          &quot;accuser&quot; ashamed for having created the
          situation in the first place.
        </ArticleParagraph>
        <ArticleImageWithLegend
          src="/articles/healthy-shame/Shame-Loop.png"
          width={600}
        >
          <ImageLegend>
            The (simplified) Shame Loop, by Thomas J.
            Scheff, in his book{" "}
            <ArticleLink href="https://www.goodreads.com/book/show/1440810.Microsociology?ac=1&from_search=true&qid=nWk1PWjlHr&rank=1">
              <em>
                Microsociology: Discourse, Emotion, and
                Social Structure
              </em>
            </ArticleLink>
            .
          </ImageLegend>
        </ArticleImageWithLegend>
        <ArticleParagraph>
          But first, let&apos;s establish a fundamental
          distinction: shame vs guilt. According to the June
          Tangney, PhD, on{" "}
          <ArticleLink href="https://www.apa.org/news/podcasts/speaking-of-psychology/guilt-shame">
            her interview for the American Psychological
            Association (APA)
          </ArticleLink>
          , shame connects an action to our identity, while
          guilt, only to our behavior. Needless to say, the
          former can be way more damaging.
        </ArticleParagraph>
        <ArticleParagraph>
          Shame has its place in society for special cases
          in which the targeted person really does need to
          rethink themselves as a whole. But it&apos;s worth
          emphasizing that the everyday tool for stopping a
          behavior should actually be &quot;guilting&quot;,
          and not shaming.
        </ArticleParagraph>
        <ArticleParagraph>
          South East Asia is especially known for being a
          region where &quot;saving face&quot; takes a
          wholly different magnitude, and during my{" "}
          <ArticleLink
            internal
            href="https://www.neofanaro.io/articles/one-year-in-asia"
          >
            one-year stay studying Go
          </ArticleLink>{" "}
          there, I was able to experience it again. That
          doesn&apos;t mean I was actually a target though.
          Since it was flagrantly apparent I wasn&apos;t
          Asian, they tried to be much nicer to me.
        </ArticleParagraph>
        <ArticleParagraph>
          Living under shame&apos;s sword of Damocles is
          very stressful. So much so that it is very likely
          the origins of why Southeast Asians are much more
          reserved and cautious than the brash Westerners,
          myself included.
        </ArticleParagraph>
        <ArticleParagraph>
          Nevertheless, society wouldn&apos;t be feasible if
          any shame were that final. And, excepting the more
          severe breaches of behavior, friends and close
          acquaintances will be much more compassionate than
          we would expect from the outside.
        </ArticleParagraph>
        <ArticleParagraph>
          It is partly because they could be a target in
          another occasion, but also because would like to
          offer you a redemption arc.
        </ArticleParagraph>
      </ArticleSection>
    </Article>
  )
}
