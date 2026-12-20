"use client"

import { ArticleProps } from "@types"

import { Article } from "@components/articles/article"
import {
  ArticleBlockQuote,
  ArticleImageWithLegend,
  ArticleLink,
  ArticleParagraph,
  ArticleSection,
  ArticleSectionTitle,
  ArticleUnorderedList,
  ImageLegend,
  NoWrap,
} from "../articleContent"

export function EyeSurgery({ article }: ArticleProps) {
  return (
    <Article article={article}>
      <ArticleSection>
        <ArticleParagraph>
          As my eyes feel like bleeding, I write here in the
          hopes I could prevent someone else from going
          through the same experience.
        </ArticleParagraph>
        <ArticleParagraph>
          About 5 years ago, I finally managed to get rid of
          my near-sightedness, my myopia. But at a cost I
          had no idea about.
        </ArticleParagraph>
        <ArticleParagraph>
          The{" "}
          <ArticleLink href="https://en.wikipedia.org/wiki/LASIK">
            LASIK
          </ArticleLink>{" "}
          surgery I went through was a resounding success,
          but my doctor never warned me about its
          side-effects, the most common and important of
          which being <em>dry eyes</em>.
        </ArticleParagraph>
        <ArticleParagraph>
          For years, I just couldn&apos;t find a way of
          articulating this problem publicly. Only a small
          fraction of the population will ever go through
          LASIK surgery after all, it is rather strange to
          communicate this side-effect. And, in fact, I
          would say I couldn&apos;t even communicate it
          properly to myself.
        </ArticleParagraph>
        <ArticleParagraph>
          LASIK works by making a cut to your cornea and
          reshaping it, the new shape correcting your
          vision. However, that cut damages many of your
          nerves responsible for lacrimation, meaning your
          eyes will be way less aware when they&apos;re dry.
          For most people, and most of normal, natural,
          human life, this isn&apos;t an issue, but, since a
          lot of modern life revolves around computers, this
          problem could devolve into chronic dryness.
        </ArticleParagraph>
        <ArticleImageWithLegend
          src="/articles/eye-surgery/LASIK-eye-surgery.jpg"
          width={600}
        >
          <ImageLegend>How LASIK works.</ImageLegend>
        </ArticleImageWithLegend>
        <ArticleParagraph>
          Being a programmer only makes the situation even
          harder to bear, although I typically don&apos;t
          experience it if all I do throughout the day is
          software development.
        </ArticleParagraph>
        <ArticleParagraph>
          What really triggers extreme dryness for me is
          playing Go on a screen. And, no, this isn&apos;t
          about glare or contrast &mdash; though they are
          indeed a big factor, one I also do keep track of
          &mdash;, but about the combined effects of us
          blinking 30-60% less when on a screen, plus
          LASIK&apos;s side-effects.
        </ArticleParagraph>
        <ArticleParagraph>
          And the fact that I blink way less than that when
          playing Go online.
        </ArticleParagraph>
        <ArticleImageWithLegend
          src="/articles/eye-surgery/han_seungju_eyedrops.png"
          width={600}
        >
          <ImageLegend>
            <ArticleParagraph>
              Here&apos;s{" "}
              <ArticleLink href="https://senseis.xmp.net/?HanSeungju">
                Han Seungju <NoWrap>한승주</NoWrap> 9p
              </ArticleLink>
              , one of the best players in Korea, also
              preparing himself with eye drops before an
              important match using a screen &mdash;
              that&apos;s the{" "}
              <ArticleLink href="https://youtu.be/wO_sX5BjEXk?t=529">
                49th SG Cup Hankook Ilbo Meijin Tournament |
                Losers&apos; Bracket Round 4 Match 2,
                against Lee Jihyun 이지현 9p
              </ArticleLink>
              .
            </ArticleParagraph>
            <ArticleParagraph>
              According to a friend, in Korea, for LASIK,
              you&apos;re obliged to sign a hefty contract
              beforehand, just so you don&apos;t sue the
              clinic based on the side-effects.
            </ArticleParagraph>
            <ArticleParagraph>
              At the time of my surgery, I didn&apos;t
              bother too much because I had never heard of
              anyone complaining about LASIK, and my father
              had gone through it as well, with him never
              complaining either.
            </ArticleParagraph>
          </ImageLegend>
        </ArticleImageWithLegend>
        <ArticleParagraph>
          You might be thinking I&apos;m talking about
          playing Go for hours, but at this point even
          sessions of less than an hour are enough to cause
          me struggles the next day. Two hours of me reading
          variations in a tough game are enough to have me
          with bleeding-like eyes for most of the next day,
          if not the next two.
        </ArticleParagraph>
        <ArticleParagraph>
          Teaching online is even worse somehow. Since
          it&apos;s essentially the same as playing plus the
          added task of having to keep track of a student, I
          blink even less, if that&apos;s even possible. As
          a result, I&apos;ve started to ponder if I should
          keep on teaching.
        </ArticleParagraph>
        <ArticleParagraph>
          For the past 3 months especially, I have been
          probably feeling some sort of dryness at least 80%
          of the time, all the while trying to lower the
          pain with a variety of eye drops, and rest.
          It&apos;s been a recurring seesaw of increasing
          pain for about 5 days, with me trying to recover
          in the next one or two days, only to restart the
          cycle right after.
        </ArticleParagraph>
        <ArticleBlockQuote>
          <ArticleParagraph>
            By the way, if you follow my videos and ever
            wondered why the lighting on me is usually
            pretty bad, that&apos;s mostly due to this
            problem. Extra lights on my face have my eyes
            drying much faster, and it hurts a lot.
          </ArticleParagraph>
        </ArticleBlockQuote>
        <ArticleParagraph>
          And, at least twice, things got so out of hand
          that even my eyesight felt damaged. That&apos;s
          because if your eyes reach the point of having
          almost no lubricant on them, your eyelids act as
          sandpaper, scratching your cornea, blurring your
          vision.
        </ArticleParagraph>
        <ArticleParagraph>
          Now, try reading through complicated variations
          while experiencing pain and struggling with even
          seeing where the stones are. Sounds like fun.
          It&apos;s at the very least distracting, and at
          the worst an impediment. From monitoring my games
          on Fox through{" "}
          <ArticleLink href="https://zhangqi.com.cn/">
            Zhangqi
          </ArticleLink>{" "}
          &mdash; check out this{" "}
          <ArticleLink
            internal
            href="/articles/zhangqi-cheating"
          >
            Zhangqi article about cheating on Fox
          </ArticleLink>{" "}
          &mdash;, when in pain, my rank seems to drop at
          least a stone, on average.
        </ArticleParagraph>
        <ArticleParagraph>
          Dry eyes were one of the reasons{" "}
          <ArticleLink
            internal
            href="/articles/one-year-in-asia"
          >
            I went to Asia to study Go
          </ArticleLink>
          . I had many others trumping it for sure, but by
          being there I was hoping to not need to play Go
          online, given that there are so many more players
          in that part of the globe.
        </ArticleParagraph>
        <ArticleParagraph>
          In the past, I did go more than once back to the
          doctor who operated on me, in order to find a
          solution or remedy to this problem. But I suspect
          she didn&apos;t expect this side-effect to be that
          relevant for my case, even though it is the number
          one on the list for LASIK. All I got from her for
          a long time was a feeling of gaslighting, that I
          was spending too much time on screens. Which I was
          for sure, but I had never experienced anything 5%
          as close as this from overnight binges playing
          videogames before the surgery, which I suspect are
          much worse than playing Go with predisposed dry
          eyes, as I suppose my eyes would be roaming around
          at high speeds while not blinking.
        </ArticleParagraph>
        <ArticleImageWithLegend
          src="/articles/eye-surgery/post_lasik_dry_eyes.jpg"
          width={500}
        >
          <ImageLegend>
            In my case, dry eyes were worse during the first
            1-2 years, but they never went away.
          </ImageLegend>
        </ArticleImageWithLegend>
        <ArticleParagraph>
          Correcting my eyesight made me realize how much of
          a handicap being nearsighted really is, especially
          if you had as high a prescription as I did &mdash;
          mine was around -5 degrees. Playing sports is the
          usual example people mention as an at least highly
          annoying aspect of not having perfect eyesight,
          but it is an actual everyday annoyance. LASIK
          opened up a new chapter in my life, and for that I
          will remain thankful.
        </ArticleParagraph>
        <ArticleParagraph>
          So, for a long time, I felt it was a no-brainer to
          get it, but recently, the feeling of regret grows
          by the day. The benefits and downsides are in
          different categories, so I cannot compute any sort
          of direct comparison, all I can do is expose this
          sad reality.
        </ArticleParagraph>
        <ArticleParagraph>
          I didn&apos;t know at the time of my surgery
          (around 2021), but there are other types of
          procedures for correcting eyesight. The major
          alternative is{" "}
          <ArticleLink href="https://en.wikipedia.org/wiki/Photorefractive_keratectomy">
            PRK
          </ArticleLink>
          , which has a much tougher recovery process,
          lasting up to 3 months, but with way less
          side-effects regarding dry eyes. Apparently,
          doctors recommend LASIK if the patient&apos;s
          cornea allows for it, usually.
        </ArticleParagraph>
        <ArticleParagraph>
          In the past few days, I visited another doctor in
          order to get a second opinion. And not much
          changed with respect to the long-term aspects of
          this chronic issue. But he did give me a few new
          recommendations, while confirming everything I had
          been able to investigate.
        </ArticleParagraph>
        <ArticleBlockQuote>
          <ArticleParagraph>
            Did I mention that my recent investigations for
            this topic were only possible thanks to ChatGPT?
            AI is really revolutionizing our access to
            information.
          </ArticleParagraph>
        </ArticleBlockQuote>
        <ArticleParagraph>
          The first ones were some more gel-like eye drops I
          could try during the day, and during sleep. It
          turns out sleep isn&apos;t at all helpful for
          recovery, because lubrication mostly only happens
          when blinking, so it is to my deep constant
          disappointment and frustration that I wake up
          feeling worsened dryness, typically.
        </ArticleParagraph>
        <ArticleParagraph>
          His second tip was to consider a procedure in
          which you cover one of the lacrimal ducts, forcing
          tears to stay for longer in your eyes. That&apos;s
          apparently a 5-minute thing which could help a
          lot, but, of course, maintenance is annoying, and
          the cover often falls off.
        </ArticleParagraph>
        <ArticleParagraph>
          With respect to Go more specifically, I have
          already considered buying one of those AI physical
          robots, in order to play online but through a
          physical medium. However, at the moment, I
          don&apos;t have any convenient place at home for
          it, and it would surely be a downgrade from the
          speed and practicality of playing on a screen. Not
          to mention that&apos;s all after I&apos;ve finally
          gotten the love for playing Go online back once
          again.
        </ArticleParagraph>
        <ArticleImageWithLegend
          src="/articles/eye-surgery/kittygo.webp"
          width={450}
        >
          <ImageLegend>
            <ArticleParagraph>
              <ArticleLink href="https://kittygo.kr/">
                KittyGo
              </ArticleLink>
              , a physical robot which can play Go, among
              many other games. KittyGo also has{" "}
              <ArticleLink href="https://www.bibabaduk.online/">
                BIBA
              </ArticleLink>{" "}
              &mdash; where I studied Go for 6 months in
              2025, during my{" "}
              <ArticleLink
                internal
                href="/articles/one-year-in-asia"
              >
                one year in Asia
              </ArticleLink>{" "}
              &mdash;, which is headed by{" "}
              <ArticleLink href="https://senseis.xmp.net/?KimSeungChun">
                Blackie 9p
              </ArticleLink>{" "}
              and{" "}
              <ArticleLink href="https://en.wikipedia.org/wiki/Di%C3%A1na_K%C5%91szegi">
                Diana Koszegi 2p
              </ArticleLink>
              , as its ambassador in South Korea.
            </ArticleParagraph>
          </ImageLegend>
        </ArticleImageWithLegend>
        <ArticleParagraph>
          I&apos;m at the point of having to change my point
          of view on many aspects of my future Go life. It
          isn&apos;t feasible nor healthy &mdash; my cornea
          and other parts of my eyes are unexpectedly 100%
          healthy actually &mdash; to go on like this.
          I&apos;ll have to redirect my Go towards more
          physical, real-life interactions, with and without
          human beings, if I would like to keep on
          practicing.
        </ArticleParagraph>
        <ArticleParagraph>
          At least now I am able to verbalize this problem
          to those who puzzled as to why I actually play and
          practice way less than they expected &mdash;
          I&apos;m not absolving myself for the other
          reasons I do not play sometimes, there are plenty
          others. Getting one hour of daily practice has
          been an actual physical struggle, sadly.
        </ArticleParagraph>
        <ArticleParagraph>
          Anyways, I&apos;ll keep updating this article as I
          get progress along this saga, and as others shed
          some light on it.
        </ArticleParagraph>
      </ArticleSection>
      <ArticleSection>
        <ArticleSectionTitle>
          Appendix &mdash; Notes on Feedback
        </ArticleSectionTitle>
        <ArticleParagraph>
          Already on the first day after I published this
          article I was receiving kind words, useful
          feedback and recommendations from friends and
          people all over the globe. Here goes a summary of
          all the extra knowledge people were able to
          provide me &mdash; a lot of it coming from the
          respective{" "}
          <ArticleLink href="https://www.reddit.com/r/baduk/comments/1yj4oz3/how_eyesightcorrecting_surgery_is_damaging_my_go/">
            post on Reddit
          </ArticleLink>{" "}
          &mdash;:
        </ArticleParagraph>
        <ArticleUnorderedList>
          <li>
            Unfortunately, more and more I feel I have
            exchanged one &quot;disability&quot;, namely
            myopia, for another, dry eyes.
          </li>
          <li>
            I cannot claim anything scientific from the
            recommendations down below, I&apos;m an n of 1
            after all, and I&apos;m applying many variables
            at the same time.
          </li>

          <li>
            LASIK is really detrimental for your peripheral
            vision, especially if you need to go from one
            end to another very fast repeatedly, it dries
            the eyes much faster, and usually generates a
            migraine. In that sense, depending on the sport,
            it could even be worse than being nearsighted.
          </li>
          <li>
            From all of the recommendations I received, the
            most effective so far have been to reduce
            &mdash; I had already been experimenting with
            these, but tried to do it more, since some of my
            friends told me they impacted them a lot
            &mdash;:
            <ArticleUnorderedList>
              <li>Brightness</li>
              <li>Contrast</li>
              <li>Blue Light</li>
            </ArticleUnorderedList>
          </li>
          <li>
            I&apos;ve tried quite a few more brands of eye
            drops in the past month, however, I still find{" "}
            <em>Fresh Tears</em>&nbsp;to be the best, and
            it&apos;s also the cheapest.
          </li>
          <li>
            For sleeping, and ophtalmologist has suggested
            using a gel-like eye drop for recovery. Using
            1-2 drops before closing your eyes does indeed
            help with improving this condition overnight,
            otherwise it either stays the same or gets
            worse.
          </li>
          <li>
            I was surprised to know that many people were
            already aware of LASIK&apos;s shortcomings, and
            disappointed at myself and the doctor who
            operated on me. I should have been more careful,
            of course.
            <ArticleUnorderedList>
              <li>
                But, considering that I didn&apos;t know of
                anyone mentioning any side-effects from
                LASIK, the fact that in Brazil LASIK is seen
                as very safe, and that my father had never
                mentioned anything after more than 15 years
                since he had that same surgery, it was very
                difficult for me not to be feeling as if the
                surgery would be a no-brainer.
              </li>
              <li>
                And that&apos;s not to mention that I was
                coming from 15 years of frustration with how
                limiting being nearsighted in sports really
                is. I did use contact lenses during that
                time, but that&apos;s still not the best.
                And using contacts is annoying for your
                peripheral vision. And have I mentioned I
                used them for water polo? How many times was
                in agony for losing them or having them
                displaced in the middle of a match...
              </li>
            </ArticleUnorderedList>
          </li>
          <li>
            <ArticleLink href="https://www.reddit.com/r/baduk/s/y94pRnP3KP">
              A Redditor mentioned blueberry-based
              supplementation
            </ArticleLink>{" "}
            as a game-changer for dry eyes. I haven&apos;t
            tried it yet, but it could be interesting, given
            that it was so impactful to someone.
          </li>
          <li>
            Many people suggested closing your eyes while
            thinking about variations. However, it&apos;s
            not as easy as it sounds, and it is much more
            intermittent than playing blind from start to
            finish. Chess players popularized playing
            blindfolded, but not a single one of them would
            rather play without looking, when it comes to
            performing optimally.
          </li>
          <li>
            Humidifying your eyelids does relieve dryness
            quite bit, though the effect is much more
            momentary than eye drops.
          </li>
          <li>
            One friend recommended using eyelid balms to
            improve dryness during sleep. I&apos;ve tried it
            a couple times but experienced basically no
            improvements. Nevertheless, his situation seems
            much more extreme than mine, and he hasn&apos;t
            gone through LASIK.
          </li>
          <li>
            Cataract surgery seems to yield not too
            dissimlar a side-effect, apparently. In that
            surgery, instead of reshaping the cornea, you
            replace it entirely, having to find a donor
            first.
          </li>
        </ArticleUnorderedList>
      </ArticleSection>
    </Article>
  )
}
