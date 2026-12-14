// Shown right under a product's title, separate from its topic tags
// — e.g. "PDF" to call out a digital download's format instead of
// baking it into the title text.
export function ProductFormatTags({
  tags,
}: {
  tags: string[]
}) {
  if (tags.length === 0) return null

  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded-md bg-slate-200 px-2 py-0.5 text-[10px] font-bold tracking-wide text-slate-600 uppercase dark:bg-slate-700 dark:text-slate-300"
        >
          {tag}
        </span>
      ))}
    </div>
  )
}
