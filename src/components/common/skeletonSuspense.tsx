import { Suspense } from "react"

import { ContentSkeleton } from "./skeleton"

export function SkeletonSuspense({
  children,
  fallback = <ContentSkeleton />,
}: {
  children: React.ReactNode
  fallback?: React.ReactNode
}) {
  return <Suspense fallback={fallback}>{children}</Suspense>
}
