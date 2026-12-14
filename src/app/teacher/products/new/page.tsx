import { redirect } from "next/navigation"
import { Metadata } from "next"

import { Main } from "@components/common/main"

import { getCurrentPlayer } from "@server"

import { NewProductForm } from "./newProductForm"

export const metadata: Metadata = {
  title: "New Product",
}

export default async function NewProductPage() {
  const player = await getCurrentPlayer()
  if (!player?.moderator) redirect("/")

  return (
    <Main>
      <section className="flex flex-col items-center gap-4">
        <h1 className="text-2xl font-bold">New product</h1>
        <NewProductForm />
      </section>
    </Main>
  )
}
