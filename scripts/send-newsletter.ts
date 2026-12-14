// Sends a published article as a newsletter issue to every confirmed
// subscriber. Usage:
//   npx tsx scripts/send-newsletter.ts <slug>
//
// Calls the app's own /api/newsletter/send route over HTTP rather than
// sending directly, since rendering an article's embedded content
// (articleContentHtml.tsx) needs the real Next.js module graph — that
// only works from inside the running app, not a bare tsx script.

import { config } from "dotenv"
config({ path: ".env.local" })

const [slug] = process.argv.slice(2)

if (!slug) {
  console.error(
    "Usage: npx tsx scripts/send-newsletter.ts <slug>",
  )
  process.exit(1)
}

async function main() {
  const baseUrl =
    process.env.NEWSLETTER_API_BASE_URL ??
    "https://www.neofanaro.io"

  const res = await fetch(
    `${baseUrl}/api/newsletter/send`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.NEWSLETTER_SEND_SECRET}`,
      },
      body: JSON.stringify({ slug }),
    },
  )

  const result = await res.json()

  if (!res.ok) {
    console.error(`Request failed (${res.status}):`, result)
    process.exit(1)
  }

  console.log(result)
}

main()
