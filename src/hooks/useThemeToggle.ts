"use client"

import { useTransition } from "react"

import { useTheme } from "next-themes"

import { update_theme } from "@actions"

export function useThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [, startTransition] = useTransition()

  function toggle() {
    const next = resolvedTheme === "dark" ? "light" : "dark"
    setTheme(next)
    startTransition(() => {
      update_theme(next)
    })
  }

  return { resolvedTheme, toggle }
}
