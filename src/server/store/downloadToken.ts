import { createHmac, timingSafeEqual } from "crypto"

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000

function sign(payload: string): string {
  return createHmac(
    "sha256",
    process.env.DOWNLOAD_TOKEN_SECRET ?? "dev-only-secret",
  )
    .update(payload)
    .digest("base64url")
}

// A compact, verifiable "orderId:productId:expiry" token — not a
// lookup key into any table, so a download link never has to touch
// the DB to check it (only to resolve the product's file afterward).
export function createDownloadToken(
  orderId: number,
  productId: number,
): string {
  const expiresAt = Date.now() + SEVEN_DAYS_MS
  const payload = `${orderId}:${productId}:${expiresAt}`
  return `${payload}:${sign(payload)}`
}

export function verifyDownloadToken(
  token: string,
): { orderId: number; productId: number } | null {
  const parts = token.split(":")
  if (parts.length !== 4) return null
  const [orderId, productId, expiresAt, signature] = parts

  const payload = `${orderId}:${productId}:${expiresAt}`
  const expectedSignature = sign(payload)
  if (
    signature.length !== expectedSignature.length ||
    !timingSafeEqual(
      Buffer.from(signature),
      Buffer.from(expectedSignature),
    )
  ) {
    return null
  }

  if (Date.now() > Number(expiresAt)) return null

  return {
    orderId: Number(orderId),
    productId: Number(productId),
  }
}
