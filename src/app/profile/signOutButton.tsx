"use client"

import { useTransition } from "react"

import { useRouter } from "next/navigation"

import { sign_out } from "@actions"

import { useLang } from "@hooks"

import { SITE_THEME_STORAGE_KEY } from "@utils"

export function SignOutButton() {
  const lang = useLang()
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  function handleSignOut() {
    startTransition(async () => {
      await sign_out()
      window.localStorage.removeItem(SITE_THEME_STORAGE_KEY)
      router.push("/")
      router.refresh()
    })
  }

  return (
    <button
      onClick={handleSignOut}
      disabled={isPending}
      className="w-max cursor-pointer rounded-full bg-red-600 px-4 py-2 text-white transition duration-300 hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-red-600 dark:hover:bg-red-500"
    >
      {isPending
        ? lang === "pt"
          ? "Saindo..."
          : "Signing out..."
        : lang === "pt"
          ? "Sair"
          : "Sign out"}
    </button>
  )
}
