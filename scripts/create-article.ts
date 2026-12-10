// Scaffolds a new article end-to-end: the public assets folder, the entry
// component, and the DB row. Usage:
//   npx tsx scripts/create-article.ts <slug> "<Title>"
// e.g.
//   npx tsx scripts/create-article.ts dry-eyes-update "Dry Eyes, One Year Later"

import { mkdirSync, existsSync, writeFileSync } from "fs"
import { join } from "path"

import { eq } from "drizzle-orm"

import { db, articlesTable } from "@db"

const [slug, title] = process.argv.slice(2)

if (!slug || !title) {
  console.error(
    'Usage: npx tsx scripts/create-article.ts <slug> "<Title>"',
  )
  process.exit(1)
}

if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
  console.error(
    "Slug must be lowercase, dash-separated (e.g. my-new-article).",
  )
  process.exit(1)
}

function slugToCamelCase(value: string): string {
  return value
    .split("-")
    .map((segment, i) =>
      i === 0
        ? segment
        : segment[0].toUpperCase() + segment.slice(1),
    )
    .join("")
}

// The component's export name is just the capitalized (PascalCase) version
// of the entry file's camelCase name.
const camelCase = slugToCamelCase(slug)
const pascalCase =
  camelCase[0].toUpperCase() + camelCase.slice(1)

const projectRoot = join(import.meta.dirname, "..")
const publicDir = join(
  projectRoot,
  "public",
  "articles",
  slug,
)
const entryFile = join(
  projectRoot,
  "src",
  "components",
  "articles",
  "entries",
  `${camelCase}.tsx`,
)

async function main() {
  const existingRow = await db
    .select({ path: articlesTable.path })
    .from(articlesTable)
    .where(eq(articlesTable.path, slug))
    .limit(1)

  if (existingRow.length > 0) {
    console.error(`Already exists in the DB: "${slug}"`)
    process.exit(1)
  }
  if (existsSync(publicDir)) {
    console.error(`Already exists: ${publicDir}`)
    process.exit(1)
  }
  if (existsSync(entryFile)) {
    console.error(`Already exists: ${entryFile}`)
    process.exit(1)
  }

  mkdirSync(publicDir, { recursive: true })

  // Most entries are plain server components — only add "use client"
  // once the article actually needs interactivity (state, handlers).
  const template = `import { ArticleProps } from "@types"

import { Article } from "@components/articles/article"
import {
  ArticleParagraph,
  ArticleSection,
} from "../articleContent"

export function ${pascalCase}({ article }: ArticleProps) {
  return (
    <Article article={article}>
      <ArticleSection>
        <ArticleParagraph>${title}</ArticleParagraph>
      </ArticleSection>
    </Article>
  )
}
`

  writeFileSync(entryFile, template)
  console.log(`Created ${publicDir}`)
  console.log(`Created ${entryFile}`)

  // All other columns (status, tags, langs, date, etc.) keep the schema's
  // own defaults — the article starts out with "draft" status.
  await db
    .insert(articlesTable)
    .values({ path: slug, titleEn: title })

  console.log(
    `Inserted the "${slug}" row into the articles table.`,
  )
  console.log(
    `Article component "${pascalCase}" will resolve automatically for path "${slug}" — no other file needs touching.`,
  )
}

main()
