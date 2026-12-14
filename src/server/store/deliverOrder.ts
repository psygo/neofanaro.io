import { eq } from "drizzle-orm"

import {
  db,
  ordersTable,
  orderItemsTable,
  productsTable,
  players,
} from "@db"

import { sendDigitalDownloadEmail } from "./deliveryEmail"

// Emails a download link for each digital item (one with a file
// attached) in a now-paid order. Lesson-type products with no file
// are silently skipped — they're fulfilled another way, not by this.
export async function deliverDigitalItems(orderId: number) {
  const [order] = await db
    .select({
      orderNumber: ordersTable.orderNumber,
      email: players.email,
    })
    .from(ordersTable)
    .innerJoin(
      players,
      eq(ordersTable.playerId, players.id),
    )
    .where(eq(ordersTable.id, orderId))
    .limit(1)

  if (!order?.email) return

  const items = await db
    .select({
      productId: orderItemsTable.productId,
      titleEn: productsTable.titleEn,
      fileBlobUrl: productsTable.fileBlobUrl,
    })
    .from(orderItemsTable)
    .innerJoin(
      productsTable,
      eq(orderItemsTable.productId, productsTable.id),
    )
    .where(eq(orderItemsTable.orderId, orderId))

  const digitalItems = items.filter(
    (item) => item.fileBlobUrl,
  )
  if (digitalItems.length === 0) return

  await sendDigitalDownloadEmail(
    order.email,
    orderId,
    order.orderNumber,
    digitalItems,
  )
}
