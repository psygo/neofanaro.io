"use client"

import {
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
} from "react"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"

import "flag-icons/css/flag-icons.min.css"

import type { Player } from "@server"

import { useLang } from "@hooks/useLang"

import { LangLink } from "./langLink"
import { NavMenu } from "./navMenu"
import { Skeleton } from "./skeleton"
import { SkeletonSuspense } from "./skeletonSuspense"
import { ThemeToggle } from "./themeToggle"

type NavProps = {
  player: Player | null
}

type PillBox = { left: number; width: number } | null

// The glass theme's active-page highlight: one pill that slides
// to the active link, instead of each link painting its own.
function useSlidingPill(pathname: string) {
  const listRef = useRef<HTMLUListElement>(null)
  const [box, setBox] = useState<PillBox>(null)
  const [animate, setAnimate] = useState(false)

  useLayoutEffect(() => {
    const list = listRef.current
    if (!list) return

    function measure() {
      const active = list?.querySelector<HTMLElement>(
        "[data-nav-active]",
      )
      setBox(
        active
          ? {
              left: active.offsetLeft,
              width: active.offsetWidth,
            }
          : null,
      )
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(list)
    list
      .querySelectorAll("li")
      .forEach((li) => observer.observe(li))
    const frame = requestAnimationFrame(() =>
      setAnimate(true),
    )
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [pathname])

  return { listRef, box, animate }
}

export function Nav({ player }: NavProps) {
  const pathname = usePathname() || "/"
  const { listRef, box, animate } = useSlidingPill(pathname)
  const [clickedFrom, setClickedFrom] = useState<
    string | null
  >(null)
  const navigating = clickedFrom === pathname

  function handleClick(e: MouseEvent<HTMLElement>) {
    const link = (e.target as HTMLElement).closest("a")
    if (!link) return
    const target = new URL(link.href, window.location.href)
    setClickedFrom(
      target.pathname !== window.location.pathname
        ? pathname
        : null,
    )
  }

  return (
    <nav
      onClick={handleClick}
      onMouseLeave={() => setClickedFrom(null)}
      data-navigating={navigating || undefined}
      className="glass-nav glass-track glass:glass-surface glass:relative glass:z-40 glass:[--nav-padding-x:6px] glass:[--nav-gap:3px] glass:lg:[--nav-gap:6px] glass:max-sm:[--nav-icon-size:calc(var(--nav-item-width)-2*round(nearest,calc((var(--nav-item-width)-var(--nav-slot-size)*0.62)/2),1px))] glass:[--nav-count:var(--nav-count-small)] glass:sm:[--nav-count:var(--nav-count-wide)] glass:[--nav-slot-size:min(40px,calc((100vw_-_47px_-_(var(--nav-count)_-_1)*3px)/(var(--nav-count)*1.4)))] glass:[--nav-item-width:round(nearest,calc(var(--nav-slot-size)*1.4),1px)] glass:[--nav-padding-y:4px] glass:ring-0 mx-auto rounded-full bg-slate-100 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800"
      style={
        {
          "--nav-count-small": player?.moderator ? 7 : 6,
          "--nav-count-wide": player?.moderator ? 9 : 8,
          paddingTop: "var(--nav-padding-y, 10px)",
          paddingBottom: "var(--nav-padding-y, 10px)",
          paddingLeft: "var(--nav-padding-x)",
          paddingRight: "var(--nav-padding-x)",
        } as CSSProperties
      }
    >
      <ul
        ref={listRef}
        className="relative flex flex-nowrap items-center justify-center"
        style={{ gap: "var(--nav-gap)" }}
      >
        <span
          aria-hidden="true"
          className={`glass:block glass-pill pointer-events-none absolute top-0 hidden rounded-full ${animate ? "transition-[left,width,opacity] delay-150 duration-400 ease-[cubic-bezier(.22,1,.36,1)]" : ""}`}
          style={{
            left: box?.left ?? 0,
            width: box?.width ?? 0,
            height: "var(--nav-slot-size)",
            opacity: box ? 1 : 0,
          }}
        />
        <FanaroIcon />
        <SoftwareLogo />
        <TeacherLogo />
        <BlogLogo />
        <StoreLogo />
        {player?.moderator && <AnalyticsLogo />}
        <div className="contents max-sm:hidden">
          <SkeletonSuspense
            fallback={<Skeleton className="size-9" />}
          >
            <LanguageIcon />
          </SkeletonSuspense>
          <ThemeToggle />
          <UserIcon player={player} />
        </div>
        <NavMenu player={player} />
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
      label={lang === "pt" ? "Aulas de Go" : "Go Lessons"}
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
  "bg-slate-950/5 text-slate-950 glass:bg-transparent dark:bg-white/10 dark:text-white dark:glass:bg-transparent"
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
  const active =
    href === "/"
      ? pathname === href
      : pathname.includes(href)
  const isActive = active
    ? activeLinkClasses
    : inactiveLinkClasses

  return (
    <LangLink href={href}>
      <li
        data-nav-active={active || undefined}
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
          width:
            "var(--nav-item-width, var(--nav-slot-size))",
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
