"use client"

type DivisionTabsProps = {
  divisions: { id: number; title: string }[]
  activeDivisionId: number
  onSelect: (divisionId: number) => void
}

export function DivisionTabs({
  divisions,
  activeDivisionId,
  onSelect,
}: DivisionTabsProps) {
  return (
    <div className="glass:gap-2 glass:border-b-0 flex gap-6 overflow-x-auto border-b border-slate-200 dark:border-slate-800">
      {divisions.map((division) => {
        const isActive = division.id === activeDivisionId
        return (
          <button
            key={division.id}
            type="button"
            onClick={() => onSelect(division.id)}
            className={`glass:rounded-full glass:border glass:px-3.5 glass:py-1.5 cursor-pointer border-b-2 px-1 pb-2 text-sm font-semibold whitespace-nowrap transition duration-300 ${
              isActive
                ? "glass-pill border-slate-900 text-slate-900 dark:border-white dark:text-white"
                : "glass-pill-hover border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
            }`}
          >
            {division.title}
          </button>
        )
      })}
    </div>
  )
}
