import { ArticleProps } from "@types"

import { Article } from "@components/articles/article"
import {
  ArticleImageWithLegend,
  ArticleLink,
  ArticleParagraph,
  ArticleSection,
  ImageLegend,
} from "../articleContent"

export function ObsBadukCoordinates({
  article,
}: ArticleProps) {
  return (
    <Article article={article}>
      <ArticleSection>
        <ArticleImageWithLegend
          src="/articles/obs-baduk-coordinates/thumbnail.png"
          height={100}
          width={600}
          className="rounded-lg"
        >
          <ImageLegend>
            The project on Github:{" "}
            <ArticleLink href="https://github.com/psygo/obs_baduk_coordinates">
              @psygo/obs_baduk_coordinates
            </ArticleLink>
          </ImageLegend>
        </ArticleImageWithLegend>

        <ArticleParagraph>
          One very common complaint from Go streamers is
          about how annoying it is to deal with coordinates
          on overlays, especially when it comes to the{" "}
          <ArticleLink href="https://www.foxwq.com/">
            Fox Weiqi server
          </ArticleLink>
          , which has very small coordinates.
        </ArticleParagraph>
        <ArticleParagraph>
          <ArticleLink href="https://obsproject.com/">
            OBS Studio
          </ArticleLink>{" "}
          uses{" "}
          <ArticleLink href="https://en.wikipedia.org/wiki/C_(programming_language)">
            C
          </ArticleLink>{" "}
          for its plugins, and programming in that language
          is not easy at all. C is infamous for being
          difficult to deal with due to it being so low
          level and free of higher level safeguards,
          especially as memory management.
        </ArticleParagraph>
        <ArticleParagraph>
          But, now, with AI, tackling that challenge is no
          big deal. That&apos;s what I tried and confirmed
          while developing a plugin for Go coordinates for
          OBS.
        </ArticleParagraph>
        <ArticleParagraph>
          After tweaking a few loose ends, the final product
          works great:{" "}
          <ArticleLink href="https://github.com/psygo/obs_baduk_coordinates">
            @psygo/obs_baduk_coordinates
          </ArticleLink>
          .
        </ArticleParagraph>
        <ArticleParagraph>
          From now on, I think it&apos;s more of a matter of
          refining the plugin, so leave your feedback in the
          comments! And, if you have any suggestions for new
          plugins, let me know!
        </ArticleParagraph>
      </ArticleSection>
    </Article>
  )
}
