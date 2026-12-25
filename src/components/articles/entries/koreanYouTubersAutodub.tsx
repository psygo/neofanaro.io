import { ArticleProps } from "@types"

import { Article } from "@components/articles/article"
import {
  ArticleParagraph,
  ArticleSection,
  ArticleLink,
} from "../articleContent"
import {
  ArticleTable,
  ArticleTableBody,
  ArticleTableCell,
  ArticleTableHead,
  ArticleTableHeaderCell,
  ArticleTableRow,
} from "../articleTable"

export function KoreanYouTubersAutodub({
  article,
}: ArticleProps) {
  return (
    <Article article={article}>
      <ArticleSection>
        <ArticleParagraph>
          Following a{" "}
          <ArticleLink
            internal
            href="/articles/chinese-youtubers-autodub"
          >
            previous article on Chinese Go YouTubers
          </ArticleLink>
          , now we&apos;re gonna list some of the best
          Korean Go YouTubers with autodubbing.
        </ArticleParagraph>
        <ArticleParagraph>
          Korean YouTube is way more active, since
          that&apos;s their main platform for sharing video
          content on Go. So, with autodubbing, there
          won&apos;t be a shortage of resources from now on,
          I believe.
        </ArticleParagraph>
        <ArticleParagraph>
          <ArticleLink href="https://www.youtube.com/@BadukTV_official">
            Baduk 바둑 TV
          </ArticleLink>{" "}
          is one of the treasures of the Go world, an
          unparalleled resource. I often check out what live
          streams they have scheduled in the future, as they
          do cover all of the world championships.
        </ArticleParagraph>
        <ArticleParagraph>
          Another highlight is definitely{" "}
          <ArticleLink href="https://www.youtube.com/@leehyunwooktv">
            Lee Hyunwook 이현욱 9p
          </ArticleLink>
          &apos;s channel. A Korean 9p offering us free
          commentary is a real gift to be cherished. He also
          does have a membership tier, so, if possible, do
          try to offer him some support!
        </ArticleParagraph>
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
                이현욱바둑TV[프로바둑9단]
              </ArticleTableCell>
              <ArticleTableCell>
                <ArticleLink href="https://www.youtube.com/@leehyunwooktv">
                  @leehyunwooktv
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
              <ArticleTableCell>프로연우</ArticleTableCell>
              <ArticleTableCell>
                <ArticleLink href="https://www.youtube.com/@proyeonwoo">
                  @proyeonwoo
                </ArticleLink>
              </ArticleTableCell>
              <ArticleTableCell className="text-center font-bold">
                ✓
              </ArticleTableCell>
              <ArticleTableCell>
                Commentary
              </ArticleTableCell>
              <ArticleTableCell>1p</ArticleTableCell>
            </ArticleTableRow>
            <ArticleTableRow>
              <ArticleTableCell>
                바알남[바둑알려주는남자]
              </ArticleTableCell>
              <ArticleTableCell>
                <ArticleLink href="https://www.youtube.com/@%EB%B0%94%EB%91%91%EC%95%8C%EB%A0%A4%EC%A3%BC%EB%8A%94%EB%82%A8%EC%9E%90">
                  @바둑알려주는남자
                </ArticleLink>
              </ArticleTableCell>
              <ArticleTableCell className="text-center font-bold">
                ✓
              </ArticleTableCell>
              <ArticleTableCell>
                Commentary
              </ArticleTableCell>
              <ArticleTableCell>Unknown</ArticleTableCell>
            </ArticleTableRow>
            <ArticleTableRow>
              <ArticleTableCell>
                최고의 한 수[바둑]
              </ArticleTableCell>
              <ArticleTableCell>
                <ArticleLink href="https://www.youtube.com/@%EC%B5%9C%EA%B3%A0%EC%9D%98%ED%95%9C%EC%88%98">
                  @최고의한수
                </ArticleLink>
              </ArticleTableCell>
              <ArticleTableCell className="text-center font-bold">
                ✓
              </ArticleTableCell>
              <ArticleTableCell>
                Commentary
              </ArticleTableCell>
              <ArticleTableCell>Unknown</ArticleTableCell>
            </ArticleTableRow>
            <ArticleTableRow>
              <ArticleTableCell>
                김성룡 바둑랩
              </ArticleTableCell>
              <ArticleTableCell>
                <ArticleLink href="https://www.youtube.com/@%EA%B9%80%EC%84%B1%EB%A3%A1%EB%B0%94%EB%91%91%EB%9E%A9">
                  @김성룡바둑랩
                </ArticleLink>
              </ArticleTableCell>
              <ArticleTableCell className="text-center font-bold">
                ✓
              </ArticleTableCell>
              <ArticleTableCell>
                Commentary
              </ArticleTableCell>
              <ArticleTableCell>Fox 9d</ArticleTableCell>
            </ArticleTableRow>
            <ArticleTableRow>
              <ArticleTableCell>
                몽사부의열혈바둑
              </ArticleTableCell>
              <ArticleTableCell>
                <ArticleLink href="https://www.youtube.com/@%EB%AA%BD%EC%82%AC%EB%B6%80%EC%9D%98%EC%97%B4%ED%98%88%EB%B0%94%EB%91%91">
                  @몽사부의열혈바둑
                </ArticleLink>
              </ArticleTableCell>
              <ArticleTableCell className="text-center font-bold">
                ✓
              </ArticleTableCell>
              <ArticleTableCell>
                Commentary
              </ArticleTableCell>
              <ArticleTableCell>Unkown</ArticleTableCell>
            </ArticleTableRow>
            <ArticleTableRow>
              <ArticleTableCell>쉬운바둑</ArticleTableCell>
              <ArticleTableCell>
                <ArticleLink href="https://www.youtube.com/@TheMylove1244">
                  @TheMylove1244
                </ArticleLink>
              </ArticleTableCell>
              <ArticleTableCell className="text-center">
                Partially
              </ArticleTableCell>
              <ArticleTableCell>
                Joseki and Patterns
              </ArticleTableCell>
              <ArticleTableCell>Unknown</ArticleTableCell>
            </ArticleTableRow>
            <ArticleTableRow>
              <ArticleTableCell>
                바둑TVㅣBADUK TV
              </ArticleTableCell>
              <ArticleTableCell>
                <ArticleLink href="https://www.youtube.com/@BadukTV_official">
                  @BadukTV_official
                </ArticleLink>
              </ArticleTableCell>
              <ArticleTableCell className="text-center">
                Very little
              </ArticleTableCell>
              <ArticleTableCell>
                Live Matches
              </ArticleTableCell>
              <ArticleTableCell>9p</ArticleTableCell>
            </ArticleTableRow>
            <ArticleTableRow>
              <ArticleTableCell>K바둑</ArticleTableCell>
              <ArticleTableCell>
                <ArticleLink href="https://www.youtube.com/@kbaduktv">
                  @kbaduktv
                </ArticleLink>
              </ArticleTableCell>
              <ArticleTableCell className="text-center">
                Very little
              </ArticleTableCell>
              <ArticleTableCell>
                Live Matches
              </ArticleTableCell>
              <ArticleTableCell>9p</ArticleTableCell>
            </ArticleTableRow>
            <ArticleTableRow>
              <ArticleTableCell>타이젬 TV</ArticleTableCell>
              <ArticleTableCell>
                <ArticleLink href="https://www.youtube.com/@tygemtv">
                  @tygemtv
                </ArticleLink>
              </ArticleTableCell>
              <ArticleTableCell className="text-center">
                ✗
              </ArticleTableCell>
              <ArticleTableCell>News</ArticleTableCell>
              <ArticleTableCell>&mdash;</ArticleTableCell>
            </ArticleTableRow>
            <ArticleTableRow>
              <ArticleTableCell>
                바둑TV 클래식 BADUK TV Classic
              </ArticleTableCell>
              <ArticleTableCell>
                <ArticleLink href="https://www.youtube.com/@baduk_tv_Classic">
                  @baduk_tv_Classic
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
                문원장바둑스쿨
              </ArticleTableCell>
              <ArticleTableCell>
                <ArticleLink href="https://www.youtube.com/@badukschool">
                  @badukschool
                </ArticleLink>
              </ArticleTableCell>
              <ArticleTableCell className="text-center">
                ✗
              </ArticleTableCell>
              <ArticleTableCell>
                Playthorugh
              </ArticleTableCell>
              <ArticleTableCell>Unkown</ArticleTableCell>
            </ArticleTableRow>
          </ArticleTableBody>
        </ArticleTable>
        <ArticleParagraph>
          One channel which really makes me uncomfortable is{" "}
          <ArticleLink href="https://www.youtube.com/@%EA%B9%80%EC%84%B1%EB%A3%A1%EB%B0%94%EB%91%91%EB%9E%A9">
            Kim Seongryong 김성룡
          </ArticleLink>
          &apos;s. Mr. Kim here is the former caster who was
          accused of improper sexual abuse by{" "}
          <ArticleLink href="https://senseis.xmp.net/?DianaKoszegi">
            Diana Koszegi 2p
          </ArticleLink>
          , which had him eventually losing his commentator
          position at Baduk TV. That case didn&apos;t get a
          conclusive verdict as far as I know, but I have to
          say his shaming tone on many of his videos does
          make me wonder. It seems he takes a real pleasure
          in shaming non-Korean players, and that might be
          what gets him so many views. Besides that feature,
          since he is not a pro, compared to Lee Hyunwook
          9p, he is not as accurate with some variations.
        </ArticleParagraph>
        <ArticleParagraph>
          Likely the only channel which beats Kim Seongryong
          in terms of output is{" "}
          <ArticleLink href="https://www.youtube.com/@%EB%B0%94%EB%91%91%EC%95%8C%EB%A0%A4%EC%A3%BC%EB%8A%94%EB%82%A8%EC%9E%90">
            @바둑알려주는남자
          </ArticleLink>{" "}
          (Baalnam) , which is composed of two people. Their
          commentary is of really high quality and I highly
          recommend it! They have a second channel,{" "}
          <ArticleLink href="https://www.youtube.com/@%EC%B5%9C%EA%B3%A0%EC%9D%98%ED%95%9C%EC%88%98">
            최고의한수
          </ArticleLink>{" "}
          (The Best Move), which focuses on the bigger
          highlights.
        </ArticleParagraph>
      </ArticleSection>
    </Article>
  )
}
