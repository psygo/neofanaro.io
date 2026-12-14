export function formatPrice(
  cents: number,
  lang: string,
): string {
  if (cents === 0) return lang === "pt" ? "Grátis" : "Free"
  const amount = (cents / 100).toFixed(2)
  return lang === "pt" ? `R$ ${amount}` : `$${amount}`
}
