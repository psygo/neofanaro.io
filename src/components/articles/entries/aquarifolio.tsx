import { ArticleProps } from "@types"

import { Article } from "@components/articles/article"
import {
  ArticleImageWithLegend,
  ArticleLink,
  ArticleParagraph,
  ArticleSection,
  ImageLegend,
} from "../articleContent"

export function Aquarifolio({ article }: ArticleProps) {
  return (
    <Article article={article}>
      <ArticleSection>
        <ArticleParagraph>
          Some 2-3 years ago, I got into the mindset that 3D
          web design was going to be the future.
          Unfortunately or not, that didn&apos;t turn out to
          be the case.
        </ArticleParagraph>
        <ArticleParagraph>
          One of biggest and main reasons for it is that
          browsers are not at all optimized for 3D. Staying
          at my{" "}
          <ArticleLink
            internal
            href="https://aquarifolio.vercel.app/"
          >
            Aquarifolio
          </ArticleLink>{" "}
          page will considerably drain your laptop&apos;s
          battery already, and that&apos;s one of the
          simplest 3D designs you can get with{" "}
          <ArticleLink href="https://threejs.org/">
            Three.js
          </ArticleLink>{" "}
          &mdash; or its React cousin,{" "}
          <ArticleLink href="https://r3f.docs.pmnd.rs">
            React Three Fiber
          </ArticleLink>{" "}
          &mdash; , it&apos;s just an aquarium with extruded
          logos of my projects .
        </ArticleParagraph>
        <ArticleImageWithLegend
          src="/articles/aquarifolio/aquarifolio_2.png"
          width={600}
        >
          <ImageLegend>
            A screenshot of my Aquarifolio.
          </ImageLegend>
        </ArticleImageWithLegend>
        <ArticleParagraph>
          Three.js has an amazing gallery of projects, and I
          really wished we could reach a version of the
          internet in which those were the norm, but perhaps
          it didn&apos;t turn out that way for the same
          reasons VR isn&apos;t the standard way of
          interacting with things either. I&apos;m not gonna
          claim I know the reasons, but one of my inklings
          about it is that it is too immersive, it requires
          too much detachment from the real world, which can
          be annoying for daily life, since we&apos;re
          rarely <em>only</em> interacting with the screen,
          we need to also interact with people and things in
          the real world.
        </ArticleParagraph>
        <ArticleImageWithLegend
          src="/articles/aquarifolio/threejs_gallery.png"
          width={600}
        >
          <ImageLegend>
            <ArticleLink href="https://threejs.org/">
              Three.js&apos;s gallery of projects
            </ArticleLink>
            .
          </ImageLegend>
        </ArticleImageWithLegend>
        <ArticleImageWithLegend
          src="/articles/aquarifolio/threejs_helmet.png"
          width={500}
        >
          <ImageLegend>
            This{" "}
            <ArticleLink href="https://threejs.org/examples/webgl_postprocessing_3dlut.html">
              helmet
            </ArticleLink>{" "}
            project used to be the most common showcase for
            Three.js.
          </ImageLegend>
        </ArticleImageWithLegend>
        <ArticleImageWithLegend
          src="/articles/aquarifolio/threejs_ball.png"
          width={500}
        >
          <ImageLegend>
            <ArticleLink href="https://spite.github.io/codevember-2026/6/">
              Another amazing project
            </ArticleLink>{" "}
            on Three.js&apos;s gallery.
          </ImageLegend>
        </ArticleImageWithLegend>
        <ArticleImageWithLegend
          src="/articles/aquarifolio/command_central_pet_dark.png"
          width={500}
        >
          <ImageLegend>
            I even build a 3D &quot;Command Central&quot;
            page for my CRM + ERP + AI project,{" "}
            <ArticleLink internal href="/articles/gerentia">
              GerentIA
            </ArticleLink>
            .
          </ImageLegend>
        </ArticleImageWithLegend>
      </ArticleSection>
    </Article>
  )
}
