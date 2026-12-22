import { ImageResponse } from "next/og"

import { get_article } from "@actions"

const WIDTH = 1200
const HEIGHT = 630
const CACHE_CONTROL =
  "public, s-maxage=86400, stale-while-revalidate=604800"

async function thumbnailDataUrl(
  origin: string,
  src: string,
  width: number,
): Promise<string | null> {
  const url = `${origin}/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`
  const response = await fetch(url, {
    headers: { accept: "image/jpeg,image/png" },
  })
  const type = response.headers.get("content-type")
  if (!response.ok || !type?.startsWith("image/"))
    return null
  const bytes = Buffer.from(await response.arrayBuffer())
  return `data:${type};base64,${bytes.toString("base64")}`
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ article_id: string }> },
) {
  const { article_id } = await params
  const article = await get_article(article_id)
  const origin = new URL(request.url).origin

  const thumbnail = article?.thumbnailSrc
    ? await thumbnailDataUrl(
        origin,
        article.thumbnailSrc,
        1200,
      )
    : null
  const logo = await thumbnailDataUrl(
    origin,
    "/logos/fanaro.io_200.png",
    256,
  )

  return new ImageResponse(
    <div
      style={{
        width: WIDTH,
        height: HEIGHT,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#070a14",
        backgroundImage:
          "radial-gradient(circle at 15% 10%, rgba(99,102,241,0.38), rgba(7,10,20,0) 55%), radial-gradient(circle at 90% 95%, rgba(56,189,248,0.22), rgba(7,10,20,0) 50%)",
      }}
    >
      <div
        style={{
          width: 1096,
          height: 540,
          display: "flex",
          flexDirection: "column",
          padding: 16,
          borderRadius: 32,
          border: "2px solid rgba(255,255,255,0.14)",
          backgroundColor: "rgba(255,255,255,0.06)",
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.16), 0 24px 70px rgba(0,0,0,0.5)",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            borderRadius: 20,
            overflow: "hidden",
            backgroundColor: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.12)",
          }}
        >
          {thumbnail ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={thumbnail}
              alt=""
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          ) : (
            <div
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {logo && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={logo}
                  alt=""
                  width={200}
                  height={200}
                />
              )}
            </div>
          )}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "14px 10px 0",
            color: "#c7d2fe",
            fontSize: 28,
            fontWeight: 600,
          }}
        >
          {logo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logo} alt="" width={36} height={36} />
          )}
          neofanaro.io
        </div>
      </div>
    </div>,
    {
      width: WIDTH,
      height: HEIGHT,
      headers: { "cache-control": CACHE_CONTROL },
    },
  )
}
