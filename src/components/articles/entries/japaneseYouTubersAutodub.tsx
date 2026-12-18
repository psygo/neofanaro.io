import { ArticleProps } from "@types"

import { Article } from "@components/articles/article"
import {
  ArticleParagraph,
  ArticleSection,
  ArticleLink,
  ArticleBlockQuote,
} from "../articleContent"
import {
  ArticleTable,
  ArticleTableBody,
  ArticleTableCell,
  ArticleTableHead,
  ArticleTableHeaderCell,
  ArticleTableRow,
} from "../articleTable"

export function JapaneseYouTubersAutodub({
  article,
}: ArticleProps) {
  return (
    <Article article={article}>
      <ArticleSection>
        <ArticleParagraph>
          Following the previous articles on{" "}
          <ArticleLink
            internal
            href="/articles/chinese-youtubers-autodub"
          >
            Chinese Go YouTubers
          </ArticleLink>{" "}
          and{" "}
          <ArticleLink
            internal
            href="/articles/korean-youtubers-autodub"
          >
            Korean Go YouTubers
          </ArticleLink>
          , now we&apos;re gonna list some of the best
          Japanese Go YouTubers with autodubbing.
        </ArticleParagraph>
        <ArticleParagraph>
          Alongside{" "}
          <ArticleLink href="https://www.youtube.com/@BadukTV_official">
            Baduk TV
          </ArticleLink>
          ,{" "}
          <ArticleLink href="https://www.youtube.com/@nihonkiin_ch">
            Nihon Kiin 日本棋
          </ArticleLink>
          &apos;s channel is also a Go world treasure. Some
          years ago they had also created a separate channel
          for English content, the{" "}
          <ArticleLink href="https://www.youtube.com/@nihonkiingochannelforovers8076">
            Nihon Kiin Go Channel for overseas
          </ArticleLink>
          , with content featuring Japanese superstars, such
          as Ichiriki Ryo 9p, but that channel is now
          inactive.
        </ArticleParagraph>
        <ArticleParagraph>
          Two other notable channels are{" "}
          <ArticleLink href="https://www.youtube.com/@gochannel7707">
            Ryu Shikun 9p
          </ArticleLink>
          &apos;s, and{" "}
          <ArticleLink href="https://www.youtube.com/@%E3%81%A4%E3%82%8B%E3%82%8A%E3%82%93%E3%83%81%E3%83%A3%E3%83%B3%E3%83%8D%E3%83%AB">
            Tsururin
          </ArticleLink>
          &apos;s. The first is famous for its series of
          blitz live games, and the latter, for the duo
          Tsuruyama Atsushi 8p and Rin Kanketsu 8p.
        </ArticleParagraph>
        <ArticleBlockQuote>
          Recently, I made a comment on Ryu Shikun 9p&apos;s
          channel about enabling autodubbing in English. He
          seems to have taken it and now his channel
          contains many autodubbed videos.
        </ArticleBlockQuote>
        <ArticleTable>
          <ArticleTableHead>
            <ArticleTableHeaderCell>
              Channel&apos;s Name
            </ArticleTableHeaderCell>
            <ArticleTableHeaderCell>
              Channel&apos;s Handle
            </ArticleTableHeaderCell>
            <ArticleTableHeaderCell>
              Has Autodubbing?
            </ArticleTableHeaderCell>
            <ArticleTableHeaderCell>
              Main Type of Content
            </ArticleTableHeaderCell>
            <ArticleTableHeaderCell>
              Content&apos;s Rank
            </ArticleTableHeaderCell>
          </ArticleTableHead>
          <ArticleTableBody className="text-left">
            <ArticleTableRow>
              <ArticleTableCell>
                囲碁棋士 柳 時熏のGo Channel
              </ArticleTableCell>
              <ArticleTableCell>
                <ArticleLink href="https://www.youtube.com/@gochannel7707">
                  @gochannel7707
                </ArticleLink>
              </ArticleTableCell>
              <ArticleTableCell className="text-center font-bold">
                ✓
              </ArticleTableCell>
              <ArticleTableCell>
                Commentary
              </ArticleTableCell>
              <ArticleTableCell>9p</ArticleTableCell>
            </ArticleTableRow>
            <ArticleTableRow>
              <ArticleTableCell>
                女流棋士・飛田早紀の囲碁チャンネル
              </ArticleTableCell>
              <ArticleTableCell>
                <ArticleLink href="https://www.youtube.com/@%E5%A5%B3%E6%B5%81%E6%A3%8B%E5%A3%AB%E9%A3%9B%E7%94%B0%E6%97%A9%E7%B4%80%E3%81%AE%E5%9B%B2">
                  @女流棋士飛田早紀の囲
                </ArticleLink>
              </ArticleTableCell>
              <ArticleTableCell className="text-center font-bold">
                ✓
              </ArticleTableCell>
              <ArticleTableCell>
                Playthrough
              </ArticleTableCell>
              <ArticleTableCell>2p</ArticleTableCell>
            </ArticleTableRow>
            <ArticleTableRow>
              <ArticleTableCell>
                みむ囲碁ちゃんねる
              </ArticleTableCell>
              <ArticleTableCell>
                <ArticleLink href="https://www.youtube.com/@mimuigo">
                  @mimuigo
                </ArticleLink>
              </ArticleTableCell>
              <ArticleTableCell className="text-center font-bold">
                ✓
              </ArticleTableCell>
              <ArticleTableCell>
                Commentary
              </ArticleTableCell>
              <ArticleTableCell>9p</ArticleTableCell>
            </ArticleTableRow>
            <ArticleTableRow>
              <ArticleTableCell>
                つるりんチャンネル
              </ArticleTableCell>
              <ArticleTableCell>
                <ArticleLink href="https://www.youtube.com/@%E3%81%A4%E3%82%8B%E3%82%8A%E3%82%93%E3%83%81%E3%83%A3%E3%83%B3%E3%83%8D%E3%83%AB">
                  @つるりんチャンネル
                </ArticleLink>
              </ArticleTableCell>
              <ArticleTableCell className="text-center">
                ✗
              </ArticleTableCell>
              <ArticleTableCell>
                Commentary
              </ArticleTableCell>
              <ArticleTableCell>8p</ArticleTableCell>
            </ArticleTableRow>
            <ArticleTableRow>
              <ArticleTableCell>
                日本棋院囲碁チャンネル【公式】
              </ArticleTableCell>
              <ArticleTableCell>
                <ArticleLink href="https://www.youtube.com/@nihonkiin_ch">
                  @nihonkiin_ch
                </ArticleLink>
              </ArticleTableCell>
              <ArticleTableCell className="text-center">
                ✗
              </ArticleTableCell>
              <ArticleTableCell>
                Live Matches
              </ArticleTableCell>
              <ArticleTableCell>9p</ArticleTableCell>
            </ArticleTableRow>
            <ArticleTableRow>
              <ArticleTableCell>
                igo shogi LIVE TV
              </ArticleTableCell>
              <ArticleTableCell>
                <ArticleLink href="https://www.youtube.com/@igoshogitv">
                  @igoshogitv
                </ArticleLink>
              </ArticleTableCell>
              <ArticleTableCell className="text-center">
                ✗
              </ArticleTableCell>
              <ArticleTableCell>
                Live Matches
              </ArticleTableCell>
              <ArticleTableCell>9p</ArticleTableCell>
            </ArticleTableRow>
            <ArticleTableRow>
              <ArticleTableCell>
                Nihon Kiin Go Channel for overseas
              </ArticleTableCell>
              <ArticleTableCell>
                <ArticleLink href="https://www.youtube.com/@nihonkiingochannelforovers8076">
                  @nihonkiingochannelforovers8076
                </ArticleLink>
              </ArticleTableCell>
              <ArticleTableCell className="text-center">
                English Native
              </ArticleTableCell>
              <ArticleTableCell>
                Commentary
              </ArticleTableCell>
              <ArticleTableCell>9p</ArticleTableCell>
            </ArticleTableRow>
          </ArticleTableBody>
        </ArticleTable>
      </ArticleSection>
    </Article>
  )
}
