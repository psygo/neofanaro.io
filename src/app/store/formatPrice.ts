import type { ProductFromDb } from "@types"

type Currency = "USD" | "BRL"

function formatMoney(
  cents: number,
  currency: Currency,
  lang: string,
): string {
  if (cents === 0) return lang === "pt" ? "Grátis" : "Free"
  return (cents / 100).toLocaleString(
    currency === "BRL" ? "pt-BR" : "en-US",
    { style: "currency", currency },
  )
}

export function formatPrice(
  cents: number,
  lang: string,
): string {
  return formatMoney(cents, "USD", lang)
}

type Priced = Pick<
  ProductFromDb,
  "priceCents" | "priceCentsBrl"
>

// Portuguese readers get the separate R$ price when one is set; the
// USD price is what checkout charges either way.
export function formatProductPrice(
  product: Priced,
  lang: string,
): string {
  return lang === "pt" && product.priceCentsBrl !== null
    ? formatMoney(product.priceCentsBrl, "BRL", lang)
    : formatPrice(product.priceCents, lang)
}

export function formatCartTotal(
  items: { product: Priced; quantity: number }[],
  lang: string,
): string {
  const inBrl =
    lang === "pt" &&
    items.every(
      ({ product }) => product.priceCentsBrl !== null,
    )
  const cents = items.reduce(
    (sum, { product, quantity }) =>
      sum +
      quantity *
        (inBrl
          ? product.priceCentsBrl!
          : product.priceCents),
    0,
  )
  return formatMoney(cents, inBrl ? "BRL" : "USD", lang)
}
