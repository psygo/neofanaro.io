import { and, eq } from "drizzle-orm"
import { NextResponse } from "next/server"

import {
  db,
  orderItemsTable,
  ordersTable,
  productsTable,
} from "@db"
import { verifyDownloadToken } from "@server/store/downloadToken"

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get(
    "token",
  )
  const verified = token && verifyDownloadToken(token)
  if (!verified) {
    return NextResponse.json(
      { error: "Invalid or expired download link" },
      { status: 403 },
    )
  }

  // Re-checked against the DB rather than trusting the token alone —
  // it only proves the link was legitimately issued, not that the
  // order is still (or was ever actually) paid.
  const [row] = await db
    .select({
      orderStatus: ordersTable.status,
      fileBlobUrl: productsTable.fileBlobUrl,
    })
    .from(orderItemsTable)
    .innerJoin(
      ordersTable,
      eq(orderItemsTable.orderId, ordersTable.id),
    )
    .innerJoin(
      productsTable,
      eq(orderItemsTable.productId, productsTable.id),
    )
    .where(
      and(
        eq(orderItemsTable.orderId, verified.orderId),
        eq(orderItemsTable.productId, verified.productId),
      ),
    )
    .limit(1)

  if (
    !row ||
    row.orderStatus !== "paid" ||
    !row.fileBlobUrl
  ) {
    return NextResponse.json(
      { error: "Invalid or expired download link" },
      { status: 403 },
    )
  }

  return NextResponse.redirect(row.fileBlobUrl)
}
