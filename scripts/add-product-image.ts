// Adds a picture to a product: copies the local file into
// public/store/<slug>/ and inserts the product_images row. Usage:
//   npx tsx scripts/add-product-image.ts <slug> <local-image-path> [--main] [--alt "..."]
// e.g.
//   npx tsx scripts/add-product-image.ts tesuji-workbook-pdf ~/Downloads/cover.jpg --main --alt "Tesuji Workbook cover"

import { copyFileSync, existsSync, mkdirSync } from "fs"
import { basename, extname, join } from "path"

import { eq, max } from "drizzle-orm"

import { db, productsTable, productImagesTable } from "@db"
import { setMainProductImage } from "@server/utils/productImages"

const args = process.argv.slice(2)
const [slug, localPath] = args
const isMain = args.includes("--main")
const altIndex = args.indexOf("--alt")
const alt = altIndex !== -1 ? args[altIndex + 1] : ""

if (!slug || !localPath) {
  console.error(
    'Usage: npx tsx scripts/add-product-image.ts <slug> <local-image-path> [--main] [--alt "..."]',
  )
  process.exit(1)
}

if (!existsSync(localPath)) {
  console.error(`No such file: ${localPath}`)
  process.exit(1)
}

async function main() {
  const [product] = await db
    .select({ id: productsTable.id })
    .from(productsTable)
    .where(eq(productsTable.slug, slug))
    .limit(1)

  if (!product) {
    console.error(`No product found for slug "${slug}"`)
    process.exit(1)
  }

  const projectRoot = join(import.meta.dirname, "..")
  const publicDir = join(
    projectRoot,
    "public",
    "store",
    slug,
  )
  mkdirSync(publicDir, { recursive: true })

  const filename = basename(localPath)
  const destPath = join(publicDir, filename)
  if (existsSync(destPath)) {
    console.error(`Already exists: ${destPath}`)
    process.exit(1)
  }
  if (!extname(filename)) {
    console.error(
      `"${filename}" has no file extension — image serving relies on it.`,
    )
    process.exit(1)
  }

  copyFileSync(localPath, destPath)
  const src = `/store/${slug}/${filename}`

  const [{ maxSortOrder }] = await db
    .select({
      maxSortOrder: max(productImagesTable.sortOrder),
    })
    .from(productImagesTable)
    .where(eq(productImagesTable.productId, product.id))

  const [row] = await db
    .insert(productImagesTable)
    .values({
      productId: product.id,
      src,
      alt,
      sortOrder: (maxSortOrder ?? -1) + 1,
    })
    .returning()

  console.log(`Copied to ${destPath}`)
  console.log(
    `Inserted product_images row (id ${row.id}) for "${slug}".`,
  )

  if (isMain) {
    await setMainProductImage(product.id, row.id)
    console.log(`Set as the main/thumbnail image.`)
  }
}

main()
