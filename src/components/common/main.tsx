import { WithReactChildren } from "@types"

type MainProps = WithReactChildren & {
  // In the glass site theme, widens the column to the home page's
  // 1160px layout. Every other page keeps the reading width.
  wide?: boolean
}

export function Main({
  children,
  wide = false,
}: MainProps) {
  return (
    <main
      className={`mx-auto flex w-full max-w-full flex-col gap-12 px-2 sm:max-w-200 sm:px-4 ${wide ? "glass:gap-20 sm:glass:max-w-290 sm:glass:gap-24" : ""}`}
    >
      {children}
    </main>
  )
}
