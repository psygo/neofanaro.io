export function Skeleton({
  className = "",
}: {
  className?: string
}) {
  return (
    <div
      aria-hidden="true"
      className={`glass:glass-surface animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800 ${className}`}
    />
  )
}

export function ContentSkeleton() {
  return (
    <div
      role="status"
      className="flex w-full flex-col gap-4 py-4"
    >
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-40 w-full rounded-2xl" />
      <Skeleton className="h-40 w-full rounded-2xl" />
      <Skeleton className="h-40 w-full rounded-2xl" />
      <span className="sr-only">Loading...</span>
    </div>
  )
}
