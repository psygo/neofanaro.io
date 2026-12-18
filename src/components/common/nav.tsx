"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"

import "flag-icons/css/flag-icons.min.css"

import type { Player } from "@server"

import { useLang } from "@hooks/useLang"

import { LangLink } from "./langLink"
import { CpiSuspense } from "./cpiSuspense"
import { ThemeToggle } from "./themeToggle"

type NavProps = {
  player: Player | null
}

export function Nav({ player }: NavProps) {
  return (
    <nav
      className="glass:glass-surface glass:[--nav-padding-x:6px] glass:ring-0 glass:lg:pt-1.5 glass:lg:pb-1.5 mx-auto rounded-full bg-slate-100 pt-2.5 pb-2.5 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800"
      style={{
        paddingLeft: "var(--nav-padding-x)",
        paddingRight: "var(--nav-padding-x)",
      }}
    >
      <ul
        className="flex flex-nowrap items-center justify-center"
        style={{ gap: "var(--nav-gap)" }}
      >
        <FanaroIcon />
        <SoftwareLogo />
        <TeacherLogo />
        <BlogLogo />
        <StoreLogo />
        {player?.moderator && <AnalyticsLogo />}
        <CpiSuspense>
          <LanguageIcon />
        </CpiSuspense>
        <ThemeToggle />
        <UserIcon player={player} />
      </ul>
    </nav>
  )
}

// ---------------------------------------------------------
// Logos

function FanaroIcon() {
  return (
    <NavIcon
      src="/logos/fanaro.io.svg"
      alt="Home"
      href="/"
      size={22}
      label="neofanaro"
      labelClassName="font-semibold"
    />
  )
}

function TeacherLogo() {
  const lang = useLang()

  return (
    <NavIcon
      label={lang === "pt" ? "Aulas de Go" : "Go lessons"}
      src="/nav/teacher.svg"
      alt="Teacher"
      href="/teacher"
      size={23.5}
      className="opacity-70 dark:opacity-80 dark:invert"
    />
  )
}

function SoftwareLogo() {
  return (
    <NavIcon
      label="Software"
      src="/nav/tie.svg"
      alt="Software"
      href="/software"
      size={24}
      className="opacity-70 dark:opacity-80 dark:invert"
    />
  )
}

function BlogLogo() {
  const lang = useLang()

  return (
    <NavIcon
      label={lang === "pt" ? "Artigos" : "Articles"}
      src="/nav/book.svg"
      alt="Blog"
      href="/articles"
      size={23.5}
      className="opacity-70 dark:opacity-80 dark:invert"
    />
  )
}

function StoreLogo() {
  const lang = useLang()

  return (
    <NavIcon
      label={lang === "pt" ? "Loja" : "Store"}
      src="/nav/store.svg"
      alt="Store"
      href="/store"
      size={23.5}
      className="opacity-70 dark:opacity-80 dark:invert"
    />
  )
}

function AnalyticsLogo() {
  return (
    <NavIcon
      src="/nav/analytics.svg"
      alt="Analytics"
      href="/analytics"
      size={23.5}
      className="opacity-70 dark:opacity-80 dark:invert"
    />
  )
}

type NavLogoProps = {
  src: string
  alt: string
  href: string
  size: number
  className?: string
  // Shown next to the icon only in the glass site theme, on wide
  // screens, where the nav has room to become a labelled pill.
  label?: string
  labelClassName?: string
}

const activeLinkClasses =
  "bg-slate-950/5 text-slate-950 dark:bg-white/10 dark:text-white"
const inactiveLinkClasses =
  "bg-transparent text-slate-700 dark:text-slate-300"

function NavIcon({
  src,
  alt,
  href,
  size,
  className = "",
  label,
  labelClassName = "",
}: NavLogoProps) {
  const pathname = usePathname() || "/"
  let isActive = ""

  if (href === "/") {
    isActive =
      pathname === href
        ? activeLinkClasses
        : inactiveLinkClasses
  } else {
    isActive = pathname.includes(href)
      ? activeLinkClasses
      : inactiveLinkClasses
  }

  return (
    <LangLink href={href}>
      <li
        className={`${isActive} flex items-center justify-center rounded-full transition duration-300 hover:bg-slate-200 dark:hover:bg-slate-800 ${label ? "glass:lg:gap-2 glass:lg:px-3.5 glass:lg:text-sm glass:lg:[--nav-item-width:auto]" : ""}`}
        style={{
          width:
            "var(--nav-item-width, var(--nav-slot-size))",
          height: "var(--nav-slot-size)",
        }}
      >
        <Image
          loading="eager"
          src={src}
          alt={alt}
          width={size}
          height={size}
          className={className}
          style={{
            width: "var(--nav-icon-size)",
            height: "var(--nav-icon-size)",
          }}
        />
        {label && (
          <span
            className={`glass:lg:inline hidden whitespace-nowrap ${labelClassName}`}
          >
            {label}
          </span>
        )}
      </li>
    </LangLink>
  )
}

// ---------------------------------------------------------
// Language Logos

function CountryFlagLogo({
  countryCode,
  href,
}: {
  countryCode: string
  href: string
}) {
  return (
    <li>
      <Link
        href={href}
        className="flex items-center justify-center rounded-full transition duration-300 hover:bg-slate-200 dark:hover:bg-slate-800"
        style={{
          width: "var(--nav-slot-size)",
          height: "var(--nav-slot-size)",
        }}
      >
        <span
          className={`fi fi-${countryCode} rounded-xl`}
          style={{
            width: "var(--nav-flag-size)",
            height: "var(--nav-flag-size)",
          }}
        ></span>
      </Link>
    </li>
  )
}

function UsaFlagLogo() {
  return (
    <CountryFlagLogo countryCode="us" href="?lang=pt" />
  )
}

function BrazilFlagLogo() {
  return <CountryFlagLogo countryCode="br" href="?" />
}

function LanguageIcon() {
  const currentLang = useLang()

  return currentLang === "en" ? (
    <UsaFlagLogo />
  ) : (
    <BrazilFlagLogo />
  )
}

// ---------------------------------------------------------
// User

function UserIcon({ player }: { player: Player | null }) {
  if (!player) {
    return (
      <NavIcon
        src="/nav/sign_in.svg"
        alt="Sign in"
        href="/sign-in"
        size={23.5}
        className="opacity-70 dark:opacity-80 dark:invert"
      />
    )
  }

  return (
    <NavIcon
      src="/nav/user.svg"
      alt={player.nick || player.name}
      href="/profile"
      size={21}
      className="opacity-70 dark:opacity-80 dark:invert"
    />
  )
}

// ---------------------------------------------------------
