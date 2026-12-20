"use client"

import type { CSSProperties } from "react"

import { useIsClient, useThemeToggle } from "@hooks"

import { MoonIcon, SunIcon } from "./themeIcons"

const navIconStyle: CSSProperties = {
  width: "var(--nav-toggle-icon-size)",
  height: "var(--nav-toggle-icon-size)",
}

export function ThemeToggle() {
  const { resolvedTheme, toggle } = useThemeToggle()
  const mounted = useIsClient()

  return (
    <li>
      <button
        type="button"
        title="Toggle dark mode"
        onClick={toggle}
        className="flex cursor-pointer items-center justify-center rounded-full text-slate-700 transition duration-300 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800"
        style={{
          width:
            "var(--nav-item-width, var(--nav-slot-size))",
          height: "var(--nav-slot-size)",
        }}
      >
        {mounted && resolvedTheme === "dark" ? (
          <SunIcon style={navIconStyle} />
        ) : (
          <MoonIcon style={navIconStyle} />
        )}
      </button>
    </li>
  )
}
