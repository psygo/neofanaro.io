import { ArticleProps } from "@types"

import { Article } from "@components/articles/article"
import {
  ArticleParagraph,
  ArticleSection,
  ArticleLink,
  ArticleImageWithLegend,
  ImageLegend,
  ArticleSectionTitle,
  ArticleUnorderedList,
  ArticleBlockQuote,
} from "../articleContent"
import { ArticleGitHubReadme } from "../githubReadme"

export function WikipediaTimeline({
  article,
}: ArticleProps) {
  return (
    <Article article={article}>
      <ArticleSection>
        <ArticleImageWithLegend
          src="/articles/wikipedia-timeline/timeline_images_of_earth.png"
          height={100}
          width={600}
        >
          <ImageLegend>
            The converted article for the{" "}
            <ArticleLink href="https://en.wikipedia.org/wiki/Timeline_of_first_images_of_Earth_from_space">
              Timeline of images of Earth from space
            </ArticleLink>
            . I&apos;ve also added a dropdown switcher for
            preserving the previous table or list views (and
            you could also add any other views).
            Unfortunately some of the features are not
            present in the app version of Wikipedia yet.
          </ImageLegend>
        </ArticleImageWithLegend>
        <ArticleParagraph>
          Recently, I got into the mindset of creating a{" "}
          <ArticleLink href="https://go-hall-of-fame.vercel.app/">
            Go (board game) Hall of Fame
          </ArticleLink>
          {/* &mdash; which I discuss here:{" "}
          <ArticleLink
            internal
            href="/articles/go-hall-of-fame"
          >
            Go | Hall of Fame
          </ArticleLink> */}
          . And, while developing the proof of concept, I
          was surprised at how nice and useful the timeline
          feature ended up being, so much so that I started
          asking myself why other websites, such as
          Wikipedia itself, didn&apos;t have one.
        </ArticleParagraph>
        <ArticleBlockQuote>
          Checkout the{" "}
          <ArticleLink
            internal
            href="/articles/go-hall-of-fame"
          >
            Go Hall of Fame
          </ArticleLink>{" "}
          article.
        </ArticleBlockQuote>
        <ArticleImageWithLegend
          src="/articles/go-hall-of-fame/timeline_1.png"
          width={600}
        >
          <ImageLegend>
            A{" "}
            <ArticleLink href="https://go-hall-of-fame.vercel.app/timeline">
              timeline
            </ArticleLink>{" "}
            example (1). Players and games are not only
            links, but entities in the database as well.
          </ImageLegend>
        </ArticleImageWithLegend>
        <ArticleImageWithLegend
          src="/articles/go-hall-of-fame/timeline_2.png"
          width={600}
        >
          <ImageLegend>
            A{" "}
            <ArticleLink href="https://go-hall-of-fame.vercel.app/timeline">
              timeline
            </ArticleLink>{" "}
            example (2).
          </ImageLegend>
        </ArticleImageWithLegend>
        <ArticleImageWithLegend
          src="/articles/wikipedia-timeline/timeline_of_go_1.png"
          width={600}
        >
          <ImageLegend>
            A{" "}
            <ArticleLink href="https://en.wikipedia.org/wiki/Timeline_of_Go">
              Timeline of Go
            </ArticleLink>
            , based on Wikipedia&apos;s{" "}
            <ArticleLink href="https://en.wikipedia.org/wiki/History_of_Go">
              History of Go
            </ArticleLink>
            , Sensei&apos;s Library{" "}
            <ArticleLink href="https://senseis.xmp.net/?GoHistory">
              Go History
            </ArticleLink>{" "}
            and my{" "}
            <ArticleLink href="https://go-hall-of-fame.vercel.app/timeline">
              Go Hall of Fame&apos;s Timeline
            </ArticleLink>
            .
          </ImageLegend>
        </ArticleImageWithLegend>
        <ArticleParagraph>
          Wikipedia is not only open to the public for
          content editing, but also open source and open to
          software contributions as well. So creating new
          components for it is possible, even if you&apos;re
          not an official maintainer.
        </ArticleParagraph>
        <ArticleImageWithLegend
          src="/articles/wikipedia-timeline/timeline_historic_inventions.png"
          height={100}
          width={600}
        >
          <ImageLegend>
            The converted article for the{" "}
            <ArticleLink href="https://en.wikipedia.org/wiki/User:Fanaro009/Timeline_of_historic_inventions">
              Timeline of historic inventions
            </ArticleLink>
            .
          </ImageLegend>
        </ArticleImageWithLegend>
        <ArticleParagraph>
          My first try at a timeline component was through{" "}
          <ArticleLink href="https://en.wikipedia.org/wiki/Wikipedia:Template_namespace">
            Wikipedia Templates
          </ArticleLink>
          , but they turn out to be highly inefficient when
          the component features multiple levels of nesting,
          which ends up blowing up the article&apos;s total
          size pretty quickly. Thus, in the end, I
          implemented things using{" "}
          <ArticleLink href="https://en.wikipedia.org/wiki/Wikipedia:Lua">
            Wikipedia Lua Modules
          </ArticleLink>
          , a newer interface for extending Wikipedia&apos;s
          core software. From Lua Modules, the next step
          would be developing a{" "}
          <ArticleLink href="https://www.mediawiki.org/wiki/Category:Extensions">
            MediaWiki Extension
          </ArticleLink>
          , but that step depends on the Wikipedia
          maintainers wanting your feature, and the process
          could take months.
        </ArticleParagraph>
        <ArticleParagraph>
          Hopefully, I won&apos;t need such a lengthy
          process for releasing this to the public.
          Actually, my component is already public, however
          Wikipedia recommends against public articles
          depending on user code, so it&apos;s likely they
          will ask me to take it down.
        </ArticleParagraph>
        <ArticleParagraph>
          But I&apos;ve also added a{" "}
          <ArticleLink href="https://en.wikipedia.org/wiki/Wikipedia_talk:Gadget#ViewSwitcher_for_Timelines">
            view switcher dropdown button
          </ArticleLink>{" "}
          to preserve the original timeline visualizations
          people had developed prior to my component, so
          nothing will be lost from any articles &mdash; my
          component is even able to automatically generate
          list and table views from the timeline view
          itself!
        </ArticleParagraph>
        <ArticleParagraph>
          I really wish my feature becomes a mainstay, as it
          feels like a contribution to humanity and a
          lifetime achievement! :) Fingers crossed!
        </ArticleParagraph>
        <ArticleBlockQuote>
          <ArticleParagraph>
            I have to say I&apos;m quite shocked by
            Wikipedia opting for its templates and modules
            having to be reimplemented in each and every
            language. This is likely the number one tenet
            for good software engineering: D.R.Y., i.e.{" "}
            <ArticleLink href="https://en.wikipedia.org/wiki/Don%27t_repeat_yourself">
              don&apos;t repeat yourself
            </ArticleLink>
            . It makes code so much more difficult and
            annoying to maintain...{" "}
          </ArticleParagraph>
          <ArticleParagraph>
            People need to basically copy-paste their code
            potentially hundreds of times in order to make
            it available in other languages. There are
            proposals for changing that, such as the{" "}
            <ArticleLink href="https://www.mediawiki.org/wiki/Global_templates">
              Global templates
            </ArticleLink>{" "}
            one, but it is ridiculous that, in 2026, 25
            years after Wikipedia&apos;s founding, we still
            have to deal with this.
          </ArticleParagraph>
        </ArticleBlockQuote>
        <ArticleGitHubReadme href="https://github.com/psygo/wikipedia_timeline" />
        <ArticleImageWithLegend
          src="/articles/wikipedia-timeline/Fanaro009.png"
          height={100}
          width={600}
        >
          <ImageLegend>
            My user page on Wikipedia,{" "}
            <ArticleLink href="https://en.wikipedia.org/wiki/User:Fanaro009">
              Fanaro009
            </ArticleLink>
            . Wikipedia enables the same features for a user
            page as for regular articles. Customize your
            page as well!
          </ImageLegend>
        </ArticleImageWithLegend>
      </ArticleSection>
      <ArticleSection>
        <ArticleSectionTitle>
          December 2026 Update
        </ArticleSectionTitle>
        <ArticleParagraph>
          I was expecting some sort of petty and
          bureaucratic Wikipedian to complain about my
          timeline edits. But I didn&apos;t anticipate it
          would be a system administrator claiming it was
          inappropriate for Wikipedia because it complicates
          editing the articles. Out of all excuses, this is
          really one of the silliest, since my timeline
          syntax isn&apos;t that hard, and 99.99% of
          Wikipedia use is about reading articles, not
          editing them.
        </ArticleParagraph>
        <ArticleParagraph>
          On this{" "}
          <ArticleLink href="https://en.wikipedia.org/wiki/User_talk:Fanaro009#Timeline_components_-_Inappropriate_for_Wikipedia">
            Timeline components - Inappropriate for
            Wikipedia
          </ArticleLink>{" "}
          topic, user{" "}
          <ArticleLink href="https://en.wikipedia.org/wiki/User:Izno">
            Izno
          </ArticleLink>{" "}
          basically chose to ignore my counter-arguments in
          a very childish way while accusing me of using
          LLMs for my answers, despite anyone with half a
          brain recognizing no LLMs talk they way I did.
        </ArticleParagraph>
        <ArticleParagraph>
          He started out by undoing what I had created for
          the{" "}
          <ArticleLink href="https://en.wikipedia.org/wiki/Timeline_of_first_images_of_Earth_from_space">
            Timeline of first images of Earth from space
          </ArticleLink>{" "}
          article, but proceeded to simply delete the
          contents of my{" "}
          <ArticleLink href="https://en.wikipedia.org/w/index.php?title=Timeline_of_Go&redirect=no">
            Timeline of Go
          </ArticleLink>{" "}
          article, claiming again that it was inappropriate
          for Wikipedia, even though that page had new
          content from Sensei&apos;s Library{" "}
          <ArticleLink href="https://senseis.xmp.net/?GoHistory">
            Go History
          </ArticleLink>
          . There are plenty of other timeline articles on
          Wikipedia that do not use my component, and he
          could have simply reformatted my content to a
          table or bullet list, instead we end up with a
          redirect to the{" "}
          <ArticleLink href="https://en.wikipedia.org/w/index.php?title=History_of_Go&redirect=yes">
            History of Go
          </ArticleLink>{" "}
          article.
        </ArticleParagraph>
        <ArticleParagraph>
          If I tried to get into an edit war with him, I
          would potentially be blocked, and he has all the
          power, since he is a Wikipedia system
          administrator. It sounds unprofessional and
          juvenile that Wikipedia doesn&apos;t have a voting
          system for changes after 25 years of existence.
          Still we have to deal with users who unilaterally
          impose themselves even when faced with no
          complaints and only compliments from everyone
          else, including other picky Wikipedians.
        </ArticleParagraph>
      </ArticleSection>
      <ArticleSection>
        <ArticleSectionTitle>
          References
        </ArticleSectionTitle>
        <ArticleUnorderedList>
          <li>
            <ArticleLink href="https://github.com/psygo/wikipedia_timeline">
              @psygo/wikipedia_timeline
            </ArticleLink>
          </li>
          <ArticleUnorderedList>
            <li>
              <ArticleLink href="https://psygo.github.io/wikipedia_timeline/">
                Wikipedia Timeline Rail Demo
              </ArticleLink>
            </li>
          </ArticleUnorderedList>
          <li>
            <ArticleLink href="https://en.wikipedia.org/wiki/Wikipedia:Village_pump_(proposals)#Timeline_Visual_Component">
              Wikipedia Timeline Component Proposal
            </ArticleLink>
          </li>
          <li>
            <ArticleLink href="https://en.wikipedia.org/w/index.php?title=Module:TimelineRail">
              Timeline Rail Lua Module
            </ArticleLink>
          </li>
          <li>
            Public Wikipedia Articles
            <ArticleUnorderedList>
              <li>
                <ArticleLink href="https://en.wikipedia.org/wiki/Timeline_of_first_images_of_Earth_from_space">
                  Timeline of images of Earth from Space
                </ArticleLink>
              </li>
              <li>
                <ArticleLink href="https://en.wikipedia.org/wiki/Timeline_of_Go">
                  Timeline of Go
                </ArticleLink>
              </li>
            </ArticleUnorderedList>
          </li>
          <li>Drafts</li>
          <ArticleUnorderedList>
            <li>
              <ArticleLink href="https://en.wikipedia.org/wiki/User:Fanaro009/Timeline_of_historic_inventions">
                Timeline of historic inventions
              </ArticleLink>
            </li>
            <li>
              <ArticleLink href="https://en.wikipedia.org/wiki/User:Fanaro009/Timeline_of_artificial_intelligence">
                Timeline of artificial intelligence
              </ArticleLink>
            </li>
          </ArticleUnorderedList>
          <li>
            <ArticleLink href="https://en.wikipedia.org/wiki/User:Fanaro009">
              Fanaro009 on Wikipedia
            </ArticleLink>
          </li>
        </ArticleUnorderedList>
      </ArticleSection>
    </Article>
  )
}
