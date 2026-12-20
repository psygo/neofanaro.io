"use client"

import { useEffect, useRef, useState } from "react"

import Image from "next/image"
import Link from "next/link"

import "flag-icons/css/flag-icons.min.css"

import type { Player } from "@server"

import { useLang } from "@hooks/useLang"
import { useIsClient, useThemeToggle } from "@hooks"

import { LangLink } from "./langLink"

const menuItemClasses =
  "flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-slate-700 transition hover:bg-slate-950/5 dark:text-slate-200 dark:hover:bg-white/10"

// The nav's language, theme mode and account entries folded into a
// single dropdown, so the main links get the room.
export function NavMenu({
  player,
}: {
  player: Player | null
}) {
  const lang = useLang()
  const pt = lang === "pt"
  const mounted = useIsClient()
  const { resolvedTheme, toggle } = useThemeToggle()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLLIElement>(null)

  useEffect(() => {
    if (!open) return
    function handlePointerDown(e: PointerEvent) {
      if (!ref.current?.contains(e.target as Node))
        setOpen(false)
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener(
      "pointerdown",
      handlePointerDown,
    )
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener(
        "pointerdown",
        handlePointerDown,
      )
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [open])

  const dark = mounted && resolvedTheme === "dark"

  return (
    <li ref={ref} className="relative">
      <button
        type="button"
        aria-label="Menu"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((prev) => !prev)}
        className="flex cursor-pointer items-center justify-center rounded-full text-slate-700 transition duration-300 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800"
        style={{
          width:
            "var(--nav-item-width, var(--nav-slot-size))",
          height: "var(--nav-slot-size)",
        }}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          style={{
            width: "var(--nav-icon-size)",
            height: "var(--nav-icon-size)",
          }}
        >
          <circle cx="5" cy="12" r="2" />
          <circle cx="12" cy="12" r="2" />
          <circle cx="19" cy="12" r="2" />
        </svg>
      </button>
      {open && (
        <div
          role="menu"
          onClick={() => setOpen(false)}
          className="glass:glass-popover absolute top-full right-0 z-50 mt-3 flex w-56 flex-col gap-0.5 rounded-2xl bg-white p-1.5 shadow-xl ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800"
        >
          <Link
            role="menuitem"
            href={lang === "en" ? "?lang=pt" : "?"}
            className={menuItemClasses}
          >
            <span
              className={`fi fi-${lang === "en" ? "br" : "us"} size-5 rounded-md`}
            />
            {lang === "en" ? "Português" : "English"}
          </Link>
          <button
            type="button"
            role="menuitem"
            onClick={toggle}
            className={menuItemClasses}
          >
            <span className="flex size-5 items-center justify-center">
              {dark ? <SunIcon /> : <MoonIcon />}
            </span>
            {dark
              ? pt
                ? "Modo claro"
                : "Light mode"
              : pt
                ? "Modo escuro"
                : "Dark mode"}
          </button>
          <LangLink
            href={player ? "/profile" : "/sign-in"}
            className={menuItemClasses}
          >
            <Image
              src={
                player
                  ? "/nav/user.svg"
                  : "/nav/sign_in.svg"
              }
              alt=""
              width={20}
              height={20}
              className="size-5 opacity-70 dark:opacity-80 dark:invert"
            />
            {player
              ? pt
                ? "Perfil"
                : "Profile"
              : pt
                ? "Entrar"
                : "Sign in"}
          </LangLink>
        </div>
      )}
    </li>
  )
}

function SunIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-5"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 0a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0V1a1 1 0 0 1 1-1zM12 20a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0v-2a1 1 0 0 1 1-1zM24 12a1 1 0 0 1-1 1h-2a1 1 0 1 1 0-2h2a1 1 0 0 1 1 1zM4 12a1 1 0 0 1-1 1H1a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1zM20.49 3.51a1 1 0 0 1 0 1.41l-1.41 1.41a1 1 0 1 1-1.41-1.41l1.41-1.41a1 1 0 0 1 1.41 0zM6.34 17.66a1 1 0 0 1 0 1.41l-1.42 1.42a1 1 0 1 1-1.41-1.42l1.41-1.41a1 1 0 0 1 1.42 0zM20.49 20.49a1 1 0 0 1-1.41 0l-1.41-1.41a1 1 0 1 1 1.41-1.42l1.41 1.42a1 1 0 0 1 0 1.41zM6.34 6.34a1 1 0 0 1-1.42 0L3.51 4.93a1 1 0 0 1 1.41-1.41l1.42 1.41a1 1 0 0 1 0 1.41z" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-5"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M20.9 14.6A9 9 0 1 1 9.4 3.1a1 1 0 0 1 1.1 1.5 7 7 0 0 0 9 9 1 1 0 0 1 1.4 1z" />
    </svg>
  )
}
