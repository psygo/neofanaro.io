"use client"

import { WithReactChildren } from "@types"

type CollapsibleFormCardProps = WithReactChildren & {
  label: string
  open: boolean
  onOpenChange: (open: boolean) => void
}

// The league page has several moderator-only forms (add player,
// create division, create league) that all followed the same
// "+ Label" button → form pattern, but with no way to close the form
// again once opened. This gives all of them a collapse button.
export function CollapsibleFormCard({
  label,
  open,
  onOpenChange,
  children,
}: CollapsibleFormCardProps) {
  if (!open) {
    return (
      <button
        type="button"
        onClick={() => onOpenChange(true)}
        className="cursor-pointer self-start rounded-full bg-slate-100 px-4 py-2 ring-1 ring-slate-200 transition duration-300 hover:bg-slate-200 dark:bg-slate-800 dark:ring-slate-700 dark:hover:bg-slate-700"
      >
        {label}
      </button>
    )
  }

  return (
    <div className="flex w-full flex-col gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-700">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300">
          {label.replace(/^\+\s*/, "")}
        </h3>
        <CollapseButton
          onClick={() => onOpenChange(false)}
        />
      </div>
      {children}
    </div>
  )
}

export function CollapseButton({
  onClick,
}: {
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Collapse"
      className="flex size-6 cursor-pointer items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
    >
      <svg
        className="size-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18 6 6 18M6 6l12 12" />
      </svg>
    </button>
  )
}
