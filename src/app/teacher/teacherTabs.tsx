"use client"

import { useState } from "react"

import { usePathname } from "next/navigation"

import { useLang } from "@hooks"

import { LangLink } from "@components/common/langLink"

const tabs = [
  {
    href: "/teacher/presentation",
    label: { en: "Teaching", pt: "Aulas" },
  },
  {
    href: "/teacher/league",
    label: { en: "League", pt: "Liga" },
  },
]

export function TeacherTabs() {
  const pathname = usePathname() || "/"
  const lang = useLang()

  const [clickedFrom, setClickedFrom] = useState<
    string | null
  >(null)
  const navigating = clickedFrom === pathname

  const activeIndex = Math.max(
    tabs.findIndex((tab) => pathname.includes(tab.href)),
    0,
  )

  return (
    <div
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a"))
          setClickedFrom(pathname)
      }}
      onMouseLeave={() => setClickedFrom(null)}
      className="glass-track glass:glass-surface glass:ring-0 relative mx-auto flex w-50 gap-2 rounded-full bg-slate-100 p-1.5 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800"
    >
      <div
        className="glass-pill absolute top-1.5 bottom-1.5 left-1.5 w-[calc(50%-0.625rem)] rounded-full bg-slate-950/5 transition-transform delay-150 duration-300 ease-out dark:bg-white/10"
        style={{
          transform: `translateX(calc(${activeIndex} * (100% + 0.5rem)))`,
        }}
      />
      {tabs.map((tab, i) => (
        <LangLink
          key={tab.href}
          href={tab.href}
          className={`relative z-10 flex-1 rounded-full px-2 py-1.5 text-center text-sm font-semibold text-slate-700 transition duration-300 dark:text-slate-300 ${i === activeIndex || navigating ? "delay-150 ease-out" : "glass-pill-hover hover:bg-slate-950/5 dark:hover:bg-white/10"}`}
        >
          {lang === "pt" ? tab.label.pt : tab.label.en}
        </LangLink>
      ))}
    </div>
  )
}
