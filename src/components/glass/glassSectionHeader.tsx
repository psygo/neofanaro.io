import type { ReactNode } from "react"

import { LangLink } from "@components/common/langLink"

import { GlassIcon } from "./glassIcon"

type GlassSectionHeaderProps = {
  eyebrow: string
  title: string
  iconSrc?: string
  // "01", "02"… — only where sections are read in sequence, like
  // the home page.
  index?: string
  action?: ReactNode
}

export function GlassSectionHeader({
  eyebrow,
  title,
  iconSrc,
  index,
  action,
}: GlassSectionHeaderProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex flex-col gap-2.5">
        <p className="glass-eyebrow flex items-center gap-2">
          {iconSrc && <GlassIcon src={iconSrc} size={14} />}
          {index ? `${index} — ${eyebrow}` : eyebrow}
        </p>
        <h2 className="text-3xl leading-tight font-bold text-(--glass-head) sm:text-[40px]">
          {title}
        </h2>
      </div>
      {action}
    </div>
  )
}

type GlassLinkProps = {
  href: string
  children: ReactNode
  iconSrc?: string
}

// The quiet "All on GitHub →" style link next to a section title.
export function GlassSectionLink({
  href,
  children,
  iconSrc,
}: GlassLinkProps) {
  const className =
    "flex items-center gap-2 text-[15px] font-semibold text-(--glass-link) transition hover:text-(--glass-head)"
  const content = (
    <>
      {iconSrc && <GlassIcon src={iconSrc} size={18} />}
      {children}
    </>
  )

  return href.startsWith("http") ? (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className={className}
    >
      {content}
    </a>
  ) : (
    <LangLink href={href} className={className}>
      {content}
    </LangLink>
  )
}
