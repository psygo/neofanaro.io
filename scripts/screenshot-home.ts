// Screenshots the home page from the top of the nav to the bottom of
// the glass hero, in dark mode, and writes it over the site's OG
// image and the one in the README.
// Usage (with the site running):
//   npm run screenshot-home
//   npm run screenshot-home -- --url http://localhost:3000 --width 1440 --height 800

import { chromium } from "playwright"

const args = process.argv.slice(2)

function option(name: string, fallback: string) {
  const index = args.indexOf(`--${name}`)
  return index >= 0 ? args[index + 1] : fallback
}

const url = option("url", "http://localhost:3000")
const width = Number(option("width", "1440"))
const height = Number(option("height", "800"))
// Breathing room above the nav, so its edge isn't cropped.
const TOP_MARGIN = 16
// Space under the card, as a share of the space above it.
const BOTTOM_GAP_RATIO = 0.75
const BOTTOM_MARGIN = 130
// Rests the card turned slightly toward the text instead of mid-sway.
const CARD_POSE =
  "perspective(1100px) rotateY(-6deg) rotateX(1deg)"

const outputs = [
  "public/metadata/neofanaro.io_sample_dark.png",
  "public/metadata/neofanaro.io_sample.png",
]

// Past the longest entrance animation: the description's delayed
// fade-in and the card finishing its first turn.
const INTRO_MS = 8000

async function main() {
  const browser = await chromium.launch()
  const context = await browser.newContext({
    viewport: { width, height: height + BOTTOM_MARGIN },
    deviceScaleFactor: 2,
  })
  await context.addCookies([
    { name: "site-theme", value: "glass", url },
    { name: "theme-mode", value: "dark", url },
  ])
  const page = await context.newPage()
  await page.goto(url, { waitUntil: "networkidle" })
  await page.addStyleTag({
    content: "nextjs-portal { display: none !important }",
  })
  await page.waitForTimeout(INTRO_MS)
  await page.addStyleTag({
    content: `section[class*="glass:flex"] ~ * { visibility: hidden }
      section[class*="glass:flex"] { min-height: calc(${height}px - 7rem) !important }
      .glass-card-sway { animation: none !important; transform: ${CARD_POSE} !important }`,
  })

  const clip = await page.evaluate(
    ([margin, ratio]) => {
      const nav = document
        .querySelector(".glass-nav")!
        .getBoundingClientRect()
      const card = document
        .querySelector(".glass-card-fade-in")!
        .getBoundingClientRect()
      const top = Math.max(0, nav.top - margin)
      return {
        x: 0,
        y: Math.floor(top + scrollY),
        width: innerWidth,
        height: Math.ceil(
          card.bottom - top + (card.top - top) * ratio,
        ),
      }
    },
    [TOP_MARGIN, BOTTOM_GAP_RATIO],
  )

  for (const output of outputs)
    await page.screenshot({
      path: output,
      clip,
      fullPage: true,
    })

  await browser.close()
  console.log(`Wrote ${outputs.join(" and ")}`)
}

main()
