import { ArticleWithComments } from "@types"

import { SITE_URL } from "@utils/siteUrl"

import { loadArticleComponent } from "@components/articles/entries/registry"

// Markers unique to <ArticleTitleSection> and <ArticleComments>'s own
// root className strings (articleTitleSection.tsx / articleComments.tsx)
// — used to cut out everything except the article's own content, since
// an entry component always renders <Article>{title section}{content}
// {comments}</Article> as one fused tree with no other seam to hook into.
const TITLE_SECTION_MARKER =
  "flex flex-col gap-1 font-semibold"
const COMMENTS_SECTION_MARKER =
  "mt-10 flex flex-col gap-4 border-t"

// Relative URLs (image sources from Next's own image optimizer, internal
// links) only resolve inside the site itself — rewrite them to absolute
// so they still work from an email client with no origin of its own.
function absolutizeUrls(html: string): string {
  return html.replace(
    /(src|href)="\/(?!\/)/g,
    `$1="${SITE_URL}/`,
  )
}

// Renders just an article's own prose/content — not its title, tags,
// vote widget, or comments — as static HTML suitable for embedding in
// an email. Styling is whatever the browser/email client defaults to:
// the site's Tailwind classes ride along in the markup but have no
// stylesheet behind them in an email context.
export async function renderArticleContentHtml(
  path: string,
  article: ArticleWithComments,
): Promise<string | undefined> {
  const Component = await loadArticleComponent(path)
  if (!Component) return undefined

  // A dynamic import, rather than a static one, so this doesn't pull
  // react-dom/server into the Server Component module graph that Next
  // statically analyzes for every page (layout.tsx -> ... -> this file)
  // — Next refuses to build if that import is static, even though this
  // use (rendering to a string for an email, never returned as a
  // response) isn't the unsafe pattern that restriction is aimed at.
  const { renderToStaticMarkup } =
    await import("react-dom/server")
  const fullHtml = renderToStaticMarkup(
    <Component article={article} />,
  )

  const titleSectionOpen = fullHtml.indexOf(
    TITLE_SECTION_MARKER,
  )
  if (titleSectionOpen === -1) return undefined

  const titleSectionClose =
    fullHtml.indexOf("</section>", titleSectionOpen) +
    "</section>".length

  const commentsMarkerIndex = fullHtml.indexOf(
    COMMENTS_SECTION_MARKER,
  )
  const commentsSectionOpen =
    commentsMarkerIndex === -1
      ? fullHtml.length
      : fullHtml.lastIndexOf(
          "<section",
          commentsMarkerIndex,
        )

  const contentHtml = fullHtml.slice(
    titleSectionClose,
    commentsSectionOpen,
  )

  return absolutizeUrls(contentHtml)
}
