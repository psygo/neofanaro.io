const WISE_PAY_BASE_URL =
  "https://wise.com/pay/me/philippepedreirascafutof"

export function getWisePayUrl(priceCents: number): string {
  const amount = (priceCents / 100).toFixed(2)
  return `${WISE_PAY_BASE_URL}?amount=${amount}&currency=USD`
}
