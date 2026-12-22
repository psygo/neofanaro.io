import type { Metadata } from "next"

import { localizedText, SITE_URL } from "@utils"

import { get_article } from "../actions/articles/get_articles"

const OG_IMAGE_WIDTH = 1200
const OG_IMAGE_HEIGHT = 630

export const topLevelMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "neofanaro.io",
  description: "neofanaro.io",
  alternates: {
    canonical: SITE_URL,
    languages: {
      en: SITE_URL,
      pt: `${SITE_URL}/?lang=pt`,
    },
  },
  icons: [
    {
      rel: "icon",
      url: "/logos/fanaro.io.svg",
      type: "image/svg+xml",
    },
    {
      rel: "icon",
      url: "/logos/favicon.png",
      type: "image/png",
    },
  ],
  openGraph: {
    title: "neofanaro.io",
    description: "Philippe Fanaro's Blog",
    url: SITE_URL,
    siteName: "neofanaro.io",
    images: [
      {
        url: "/metadata/neofanaro.io_sample_dark.png",
      },
    ],
  },
}

export async function generateArticleMetadataHelper(
  path: string,
  lang?: string,
): Promise<Metadata> {
  const article = await get_article(path)
  if (!article) return {}

  const title = localizedText(
    article.titleEn,
    article.titlePt,
    lang ?? "en",
  )
  const description = localizedText(
    article.descriptionEn,
    article.descriptionPt,
    lang ?? "en",
  )

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [
        {
          url: `/articles/${path}/og`,
          width: OG_IMAGE_WIDTH,
          height: OG_IMAGE_HEIGHT,
        },
      ],
    },
  }
}
