import { ArticleProps } from "@types"

import { Article } from "@components/articles/article"
import {
  ArticleParagraph,
  ArticleSection,
  ArticleLink,
  ArticleSectionTitle,
  ArticleYouTubeIframe,
  ArticleAiSenseiIframe,
  ArticleSubSectionTitle,
  ArticleSubSection,
  ArticleTableOfContents,
  ArticleUnorderedList,
  ArticleImageWithLegend,
  ImageLegend,
  ArticleQuote,
  ArticleBlockQuote,
} from "../articleContent"
import { GoViewerBoard } from "../../goViewer/goViewerBoard"
import { GoViewer } from "../../goViewer/goViewer"
import { GoViewerPlayers } from "../../goViewer/goViewerPlayers"
import { GoViewerControls } from "../../goViewer/goViewerControls"
import { GoViewerLegend } from "../../goViewer/goViewerLegend"

export function BestGamesOf2026({ article }: ArticleProps) {
  return (
    <Article article={article}>
      <ArticleTableOfContents />
      <ArticleSection>
        <ArticleSectionTitle>
          Introduction
        </ArticleSectionTitle>
        <ArticleParagraph>
          The year of our lord 2026 is closing out and
          we&apos;ve had many epic games to cherish.
        </ArticleParagraph>
        <ArticleParagraph>
          Here are two other resources for you if you would
          like to check out more outstanding games:
        </ArticleParagraph>
        <ArticleUnorderedList>
          <li>
            <ArticleLink href="https://www.youtube.com/@JianqiuChen">
              Go Games Series &mdash; YouTube Channel
            </ArticleLink>
          </li>
          <li>
            <ArticleLink href="https://www.youtube.com/playlist?list=PLMYMhzMuvitRTPetvlWIy4rUhQNkT1zmh">
              Philippe Fanaro &mdash; Go - Reviews Playlist
            </ArticleLink>
          </li>
          <li>
            <ArticleLink href="https://www.youtube.com/playlist?list=PLeL-TssJiolY">
              Philippe Fanaro &mdash; Go - Pro Games
              Playlist
            </ArticleLink>
          </li>
          <li>
            <ArticleLink href="https://www.youtube.com/playlist?list=PLaeM8oicpwJo">
              Philippe Fanaro &mdash; Go - AI vs Human
              Playlist
            </ArticleLink>
          </li>
          <li>
            <ArticleLink href="https://www.youtube.com/playlist?list=PLdJ5Llv4K60Q">
              Philippe Fanaro &mdash; Go - AI Playlist
            </ArticleLink>
          </li>
        </ArticleUnorderedList>
      </ArticleSection>
      <ArticleSection>
        <ArticleSectionTitle>
          The Best Go Games of 2026
        </ArticleSectionTitle>
        <ArticleSubSection>
          <ArticleSubSectionTitle>
            Shin Jinseo 9p vs Byun Sangil 9p &mdash; Samsung
            Cup - Semi-Final
          </ArticleSubSectionTitle>
          <ArticleParagraph>
            Going into this game, Byun Sangil 9p was facing
            a 9-43 head-to-head record against Shin Jinseo
            9p. In a post-game interview, when asked about
            it, he even said:
          </ArticleParagraph>
          <ArticleQuote>
            &quot;There is no way not to be conscious about
            it.&quot;
          </ArticleQuote>
          <ArticleYouTubeIframe
            src="https://www.youtube.com/embed/NaiOxgP8BZE"
            title="Baduk TV - Shin Jinseo 9p vs Byun Sangil 9p &mdash; The Samsung Cup - Semi-Final"
          />
          <ArticleYouTubeIframe
            src="https://www.youtube.com/embed/6alyCMYmrBw"
            title="Go Games Series - Shin Jinseo 9p vs Byun Sangil 9p &mdash; The Samsung Cup - Semi-Final"
          />
          <ArticleParagraph>
            Both Korean 9p&apos;s played like demigods, so
            close to AI almost the entire game, with the
            game constantly on a knife&apos;s edge. Baduk TV
            had to hide their AI evaluation bar from the
            stream multiple times during the match, due to
            AI going crazy with its estimates.
          </ArticleParagraph>
          <ArticleParagraph>
            SJS&apos;s face when the fight for the ko on the
            right and the multiple dragons escalated
            summarizes everything pretty well:
          </ArticleParagraph>
          <ArticleImageWithLegend
            src="/articles/best-games-of-2026/sjs_wtf_face.jpeg"
            width={600}
          >
            <ImageLegend>
              If even SJS reacts to this game like this...
            </ImageLegend>
          </ArticleImageWithLegend>
          <ArticleAiSenseiIframe
            src="https://ai-sensei.com/game/wCbiGfZSh7TjX5eXM8TDgvMzi5u2/0398c1d0-86c8-403c-9d1f-d411ecbd2c12"
            title="Shin Jinseo 9p vs Byun Sangil 9p &mdash; The Samsung Cup - Semi-Final"
            move={49}
          />
        </ArticleSubSection>
        <ArticleSubSection>
          <ArticleSubSectionTitle>
            Fukuoka Kotaro 7p vs Ichiriki Ryo 9p &mdash;
            Honinbo Title Match - Game 4
          </ArticleSubSectionTitle>
          <ArticleParagraph>
            This year was{" "}
            <ArticleLink href="https://senseis.xmp.net/?FukuokaKotaro">
              Fukuoka Kotaro 8p
            </ArticleLink>
            &apos;s breakthrough to the top of the Go scene
            for sure, both domestically and internationally.
          </ArticleParagraph>
          <ArticleYouTubeIframe
            src="https://www.youtube.com/embed/G_C3MC8B17w"
            title="Go Games Series - Fukuoka Kotaro 7p vs Ichiriki Ryo 9p - Honinbo Title Match - Game 4"
          />
          <ArticleParagraph>
            Against Ichiriki Ryo 9p, we expect gargantuan
            fights everywhere. But Fukuoka showed us another
            path towards victory, by focusing on the bigger
            picture.
          </ArticleParagraph>
          <ArticleAiSenseiIframe
            src="https://ai-sensei.com/game/wCbiGfZSh7TjX5eXM8TDgvMzi5u2/5Ki4bAU1oKWaw0eo4hPr"
            title="Fukuoka Kotaro 7p vs Ichiriki Ryo 9p - Honinbo Title Match - Game 4"
            move={49}
          />
          <ArticleParagraph>
            Eventually, Fukuoka managed to clinch the
            Honinbo title away from Ichiriki Ryo 9p, in a
            thrilling 7-game series.
          </ArticleParagraph>
        </ArticleSubSection>
        <ArticleSubSection>
          <ArticleSubSectionTitle>
            Shin Jinseo 9p vs Byun Sangil 9p &mdash; Korean
            National Team League
          </ArticleSubSectionTitle>
          <ArticleParagraph>
            After losing yet another world championship
            title to Shin Jinseo 9p, Byun Sangil 9p faced
            his nemesis once again, for the Korean National
            Team League on Baduk TV, on September 24th,
            2026.
          </ArticleParagraph>
          <ArticleYouTubeIframe
            src="https://www.youtube.com/embed/a45BnGx7UDM"
            title="Baduk TV - Shin Jinseo 9p vs Byun Sangil 9p - The National Korean Team League"
          />
          <ArticleParagraph>
            From an invasion in the bottom-left, SJS (Black)
            started gambling with having half the board in
            exchange for dying with the invader group.
          </ArticleParagraph>
          <ArticleAiSenseiIframe
            src="https://ai-sensei.com/game/wCbiGfZSh7TjX5eXM8TDgvMzi5u2/5c3b02a3-d941-47a2-aa42-0cfbfcfc783f"
            title="Shin Jinseo 9p vs Byun Sangil 9p - AI Sensei analysis"
            move={84}
          />
        </ArticleSubSection>
        <ArticleSubSection>
          <ArticleSubSectionTitle>
            Shibano Toramaru 9p vs Ichiriki Ryo 9p &mdash;
            Meijin Title Match - Game 7
          </ArticleSubSectionTitle>
          <ArticleParagraph>
            In the final game for the prestigious and
            historical{" "}
            <ArticleLink href="https://senseis.xmp.net/?Meijin">
              Meijin
            </ArticleLink>{" "}
            title, Shibano and Ichiriki both went all-in
            from start to finish.
          </ArticleParagraph>
          <ArticleParagraph>
            Starting with one of the most complex post-AI
            josekis on the top-left, the game became a
            tesuji-fest till the end.
          </ArticleParagraph>
          <ArticleYouTubeIframe
            src="https://www.youtube.com/embed/rSZ7tmyRbpI"
            title="Go Games Series - Shibano Toramaru 9p vs Ichiriki Ryo 9p &mdash; Meijin Title Match - Game 7"
          />
          <ArticleAiSenseiIframe
            src="https://ai-sensei.com/game/wCbiGfZSh7TjX5eXM8TDgvMzi5u2/316be452-c0b4-4def-ab00-1cc363a79cc8?move=66"
            title="Shibano Toramaru 9p vs Ichiriki Ryo 9p &mdash; Meijin Title Match - Game 7"
            move={84}
          />
        </ArticleSubSection>
        <ArticleSubSection>
          <ArticleSubSectionTitle>
            Li Qincheng 9p vs Byun Sangil 9p &mdash; Samsung
            Cup - Final - Game 3
          </ArticleSubSectionTitle>
          <ArticleParagraph>
            <ArticleLink href="https://senseis.xmp.net/?LiQincheng">
              Li Qincheng 9p
            </ArticleLink>{" "}
            had an amazing run during the 2026 Samsung Cup.
            World famous for being the fastest top
            professional, he pretty much managed to beat Gu
            Zihao 9p using only 30 min out of 2h, while Gu
            Zihao struggled with byo-yomi.
          </ArticleParagraph>
          <ArticleParagraph>
            However, the 2 last games of the final will
            likely make him change his approach to time
            management. The whole Go community watched as he
            played quickly during key moments which could
            have completely change the outcome of the game.
            During both of Byun Sangil 9p&apos;s wins in the
            final, Li Qincheng still had more than an hour
            on the clock:
          </ArticleParagraph>
          <ArticleQuote>
            Spending an hour thinking or spending your whole
            life regretting not having thought for an hour?
          </ArticleQuote>
          <ArticleParagraph>
            That is the question.
          </ArticleParagraph>
          <ArticleParagraph>
            Li Qincheng 9p is still not that old (b. 1998),
            so he&apos;ll have other opportunities to turn
            things around, but some world class players have
            historically only had one chance.
          </ArticleParagraph>
          <ArticleParagraph>
            All that said, as Go Games Series&apos;s
            Jiangqiu Chen emphasizes, it looks more and more
            as if this behavior is actually a psychological
            impediment or limitation for Li Qincheng 9p,
            maybe he has extreme difficulties to be able to
            focus for long stretches of time.
          </ArticleParagraph>
          <ArticleBlockQuote>
            Another player who had similar issues was{" "}
            <ArticleLink href="https://senseis.xmp.net/?XieKe">
              Xie Ke 9p
            </ArticleLink>
            , who lost the prestigious{" "}
            <ArticleLink href="https://senseis.xmp.net/?IngCup">
              Ing Cup
            </ArticleLink>{" "}
            to Ichiriki Ryo 9p in 2024, while having plenty
            of time on the clock.
          </ArticleBlockQuote>
          <ArticleParagraph>
            And I guess I&apos;m on the same boat, since I
            also played a move in an important game while
            having time to spare, during my{" "}
            <ArticleLink
              internal
              href="/articles/second-brazil-open-2026"
            >
              2nd place run in the 2026 Brazil Open
            </ArticleLink>
            .
          </ArticleParagraph>
          <ArticleYouTubeIframe
            src="https://www.youtube.com/embed/dAR8K40-GdA"
            title="Baduk TV - Li Qincheng 9p vs Byun Sangil 9p - Samsung Cup - Final - Game 3"
          />
          <ArticleYouTubeIframe
            src="https://www.youtube.com/embed/ENC4KWGDbVE"
            title="Lee Hyunwook - Li Qincheng 9p vs Byun Sangil 9p - Samsung Cup - Final - Game 3"
          />
          <ArticleYouTubeIframe
            src="https://www.youtube.com/embed/YwMLi4x8Fho"
            title="Go Games Series - Li Qincheng 9p vs Byun Sangil 9p - Samsung Cup - Final - Game 3"
          />
          <ArticleAiSenseiIframe
            src="https://ai-sensei.com/game/wCbiGfZSh7TjX5eXM8TDgvMzi5u2/11116c83-aa4c-4037-9a68-5cb2de8c87d3?move=116"
            title="Baduk TV - Li Qincheng 9p vs Byun Sangil 9p - Samsung Cup - Final - Game 3"
            move={84}
          />
          <ArticleParagraph>
            After the Samsung Cup debacle, Li Qincheng 9p
            continued to perform well, while still playing
            extremely quickly, which goes to show how
            mentally strong he is.
          </ArticleParagraph>
          <ArticleParagraph>
            So far, he managed to get to the 2026-2027
            Chunlan Cup final against Shin Jinseo 9p, and is
            going deep in the 2026-2027 World Kiseonjeon
            &mdash; the Korean name for World Kisei. That
            last run even included a win against Park
            Junghwan 9p, the tournament&apos;s defending
            champion, in which he left his opponent so
            flustered and awed that he didn&apos;t resign
            and choose to count an 18-point loss.
          </ArticleParagraph>
          <ArticleYouTubeIframe
            src="https://www.youtube.com/embed/mehSPjYkNeY"
            title="Lee Hyunwook - Li Qincheng 9p vs Park Junghwan 9p - World Kiseonjeon 2026-2027 - Round of 16"
          />
          <ArticleAiSenseiIframe
            src="https://ai-sensei.com/game/wCbiGfZSh7TjX5eXM8TDgvMzi5u2/f61453b2-47cf-4e6f-adda-12faaa1d64c3"
            title="Li Qincheng 9p vs Park Junghwan 9p - World Kiseonjeon 2026-2027 - Round of 16"
            move={84}
          />
        </ArticleSubSection>
      </ArticleSection>
      <ArticleSection>
        <ArticleSectionTitle>
          Outro &mdash; AlphaGo GreenSpot and Shin Jinseo 9p
          vs KataGo
        </ArticleSectionTitle>
        <ArticleParagraph>
          Any other epic games from 2026 I didn&apos;t
          cover? Let me know in the comments!
        </ArticleParagraph>
        <ArticleParagraph>
          But before we end this article, I couldn&apos;t
          get away without mentioning the &quot;Shin Jinseo
          9p vs KataGo on a 2-Stone Handicap&quot; match
          this year. That was done to commemorate 10 years
          since the historical &quot;Lee Sedol 9p vs{" "}
          <ArticleLink href="https://senseis.xmp.net/?AlphaGo">
            AlphaGo
          </ArticleLink>
          &quot; match, which, as we all know, changed Go
          forever, and ushered in a new era for AI not only
          for this more-than-2,000 years old game, but for
          the whole world.
        </ArticleParagraph>
        <ArticleParagraph>
          Initially, the event was supposed to be Shin
          Jinseo 9p vs AlphaGo, but we had to be content
          with a lower profile set of games between a newer,
          much improved &mdash; at least 1 stone stronger
          than KataGo &mdash; version of AlphaGo &mdash;
          codenamed &quot;AlphaGo GreenSpot (
          <ArticleLink href="https://online-go.com/player/2002470/">
            cGreenSpot
          </ArticleLink>
          ). It played a set of 7 more or less quick games
          against anonymous Korean pros online, at absurd
          handicaps, ranging from 6 to 3 stones. And then
          proceeded to simply disappear, leaving everyone
          speechless, confused and disappointed.
        </ArticleParagraph>
        <ArticleParagraph>
          So much so that I believe the Korea Baduk
          Association (KBA) decided to organize their own
          version of the event, versus KataGo.
          Unfortunately, even though KataGo had broken
          through in the preceding months to become the best
          AI for the first time, it did&apos;t seem to be
          tailored for handicap play, its moves being way
          too proper, for the most part.
        </ArticleParagraph>
        <ArticleParagraph>
          Spoiler alert, but Shin Jinseo 9p managed to win
          the match 2-1, after losing a work of art of a
          game for the series&apos;s opener. And that
          included a very unexpected third move, a 3-space,
          high approach:
        </ArticleParagraph>
        <GoViewer sgf="/articles/best-games-of-2026/sjs_vs_katago_1.sgf">
          <GoViewerBoard
            startAt="end"
            interactive={true}
            showMoveNumbers
            showCapturedStones
          />
          <GoViewerPlayers
            playerBlack="Shin Jinseo 9p"
            playerWhite="KataGo"
          />
          <GoViewerControls />
          <GoViewerLegend>
            KataGo&apos;s very unexpected 3-space high
            approach to the top-right corner.
          </GoViewerLegend>
        </GoViewer>
        <ArticleParagraph>
          <ArticleLink href="https://www.youtube.com/@JianqiuChen">
            Go Game Series
          </ArticleLink>{" "}
          covered all the games for that match, check his
          commentary out:
        </ArticleParagraph>
        <ArticleYouTubeIframe
          src="https://www.youtube.com/embed/9R3htMM33dc"
          title="Go Game Series - The Painting of God [Katago VS Shin Jinseo Game 1] Full English Commentary"
        />
        <ArticleAiSenseiIframe
          src="https://ai-sensei.com/game/wCbiGfZSh7TjX5eXM8TDgvMzi5u2/HMYKPoPsZ4Y4Fbu1BC62"
          title="Shin Jinseo 9p vs KataGo &mdash; Game 1"
          move={84}
        />
      </ArticleSection>
    </Article>
  )
}
