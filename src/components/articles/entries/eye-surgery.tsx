"use client"

import { ArticleProps } from "@types"

import { Article } from "@components/articles/article"
import {
  ArticleBlockQuote,
  ArticleImageWithLegend,
  ArticleLink,
  ArticleParagraph,
  ArticleSection,
  ImageLegend,
} from "../articleContent"

export function EyeSurgery({ article }: ArticleProps) {
  return (
    <Article article={article}>
      <ArticleSection>
        <ArticleParagraph>
          As my eyes feel like bleeding, I write here in the
          hopes I can prevent someone else from going
          through the same experience.
        </ArticleParagraph>
        <ArticleParagraph>
          About 5 years ago, I finally managed to get rid of
          my near-sightedness, my myopia. But at a cost I
          had no idea about.
        </ArticleParagraph>
        <ArticleParagraph>
          The LASIK surgery I went through was a resounding
          success, but my doctor never warned me about its
          side-effects, the most common and important of
          which being <em>dry eyes</em>.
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
        <ArticleParagraph>
          Being a programmer only makes the situation even
          harder to bear, although I typically don&apos;t
          experience it if all I do throughout the day is
          software development.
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
          What really triggers extreme dryness for me is
          playing Go on a screen. And, no, this isn&apos;t
          about glare or contrast &mdash; though they are
          indeed a factor &mdash;, but about the combined
          effects of us blinking 30-60% less when on a
          screen, plus LASIK&apos;s side-effects. And I
          would say I blink way less than that when playing
          Go online.
        </ArticleParagraph>
        <ArticleParagraph>
          You might be thinking I&apos;m talking about
          playing Go for hours, but even sessions of less
          than an hour are enough to cause me struggles the
          next day. Two hours of me reading variations in a
          tough game are enough to have me bleeding-like
          eyes for most of the next day, if not the next
          two.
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
            wondered why the lighting on my is usually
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
          seeing the where the stones are. Sounds like fun.
        </ArticleParagraph>
        <ArticleParagraph>
          Dry eyes were one of the reasons{" "}
          <ArticleLink
            internal
            href="/articles/one-year-in-asia"
          >
            I went to Asia to study Go
          </ArticleLink>
          . I had many other reasons trumping it for sure,
          but by being there I was hoping to not need to
          play Go online, since there are so many more
          players in that part of the globe.
        </ArticleParagraph>
        <ArticleParagraph>
          For years, I just couldn&apos;t articulate this
          problem publicly. Only a small fraction of the
          population will ever go through LASIK surgery, it
          is rather strange to communicate this side-effect,
          and, in fact, I would say I couldn&apos;t even
          communicate it properly to myself.
        </ArticleParagraph>
        <ArticleParagraph>
          In the past, I did go more than once back to the
          doctor who operated me to find a solution to this
          problem. But I suspect she didn&apos;t expect this
          side-effect to be that relevant for my case, even
          though it is the number one on the list for LASIK.
          All I got for a long time was a feeling of
          gas-lighting, that I was spending too much time on
          screens. Which I was for sure, but I had never
          experienced anything 10% as close as this from
          overnight binges playing videogames before the
          surgery, which I suspect are much worse than
          playing Go for dry eyes, as I suspect my eyes
          would be roaming around at high speeds while not
          blinking.
        </ArticleParagraph>
        <ArticleImageWithLegend
          src="/articles/eye-surgery/eye_anatomy.jpeg"
          width={600}
        >
          <ImageLegend>An eye anatomy diagram.</ImageLegend>
        </ArticleImageWithLegend>
        <ArticleParagraph>
          Correcting my eyesight made me realize how much of
          a handicap being nearsighted really is, especially
          if you had a high prescription as I did &mdash;
          mine was around -5 degrees. Playing sports is the
          usual example people mention as an at least highly
          annoying aspect of not having perfect eyesight,
          but it is an actual everyday annoyance.
        </ArticleParagraph>
        <ArticleParagraph>
          For a long time, I felt it was a no-brainer to get
          it, but nowadays, the feeling of regret grows by
          the day. The benefits and downsides are in
          different categories, so I cannot compute any sort
          of direct comparison, all I can do is expose this
          sad reality.
        </ArticleParagraph>
        <ArticleParagraph>
          I didn&apos;t know at the time of my surgery, but
          there are other types of procedures for correcting
          eyesight. The other major alternative is PRK,
          which has a much tougher recovery process, lasting
          up to 3 months, but with way less side-effects
          regarding dry eyes. Apparently, doctors recommend
          LASIK if the patient&apos;s cornea allows for it
          usually.
        </ArticleParagraph>
        <ArticleParagraph>
          In the past few days, I visited another doctor in
          order to get a second opinion. And not much
          changed with respect to the long-term aspects of
          this issue. But he did give me a few new
          recommendations.
        </ArticleParagraph>
        <ArticleParagraph>
          The first are some more gel-like eye drops I could
          try during the day, and during sleep. It turns out
          sleep isn&apos;t at all helpful, because
          lubrication mostly only happens when blinking, so
          it is to my deep constant disappointment and
          frustration that I wake up feeling worse dryness
          typically.
        </ArticleParagraph>
        <ArticleParagraph>
          His second tip was to consider a procedure in
          which you cover one of the lacrimal ducts, having
          tears stay for longer in your eyes. That&apos;s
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
          it, and it would for sure be a downgrade from the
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
            <ArticleLink href="https://kittygo.kr/">
              KittyGo
            </ArticleLink>
            , a physical robot which can play Go, among many
            other games. KittyGo also has{" "}
            <ArticleLink href="https://www.bibabaduk.online/">
              BIBA
            </ArticleLink>{" "}
            &mdash; where I studied Go for 6 months in 2025,
            during my{" "}
            <ArticleLink
              internal
              href="/articles/one-year-in-asia"
            >
              one year in Asia
            </ArticleLink>
            , headed by{" "}
            <ArticleLink href="https://senseis.xmp.net/?KimSeungChun">
              Blackie 9p
            </ArticleLink>{" "}
            and{" "}
            <ArticleLink href="https://en.wikipedia.org/wiki/Di%C3%A1na_K%C5%91szegi">
              Diana Koszegi 2p
            </ArticleLink>
            , as its ambassador in South Korea.
          </ImageLegend>
        </ArticleImageWithLegend>
        <ArticleParagraph>
          I&apos;m at the point of having to change my point
          of view on many aspects of my future Go life. It
          isn&apos;t feasible nor healthy &mdash; my cornea
          and other parts of my eyes are 100% healthy
          actually &mdash; to go on like this. I&apos;ll
          have to redirect my Go towards more physical,
          real-life interactions, with and without human
          beings, if I would like to keep on practicing.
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
          And I&apos;ll keep updating this article as I get
          progress with this issue, and as others shed some
          light on it.
        </ArticleParagraph>
      </ArticleSection>
    </Article>
  )
}
