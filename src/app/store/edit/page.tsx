import Link from "next/link"
import { redirect } from "next/navigation"
import { Metadata } from "next"

import {
  get_all_products_admin,
  getCurrentPlayer,
} from "@server"

import { AdminProductList } from "./adminProductList"

export const metadata: Metadata = {
  title: "Manage Products",
}

export default async function AdminProductsPage() {
  const player = await getCurrentPlayer()
  if (!player?.moderator) redirect("/")

  const products = await get_all_products_admin()

  return (
    // This admin table benefits from more room than the site's
    // standard content width, so it breaks out of <Main> up to a
    // wider cap instead of inheriting its max-width.
    <div className="sm:mx-[calc(50%-50vw)] sm:px-4">
      <section className="flex flex-col gap-4 sm:mx-auto sm:max-w-300">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-bold">
            Manage Products
          </h1>
          <Link
            href="/store/edit/new"
            className="cursor-pointer rounded-lg bg-slate-100 px-4 py-2 ring-1 ring-slate-200 transition duration-300 hover:bg-slate-200 dark:bg-slate-800 dark:ring-slate-700 dark:hover:bg-slate-700"
          >
            + New product
          </Link>
        </div>
        <AdminProductList products={products ?? []} />
      </section>
    </div>
  )
}
