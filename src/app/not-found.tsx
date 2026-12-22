import { NotFoundMessage } from "@components/not-found/notFoundMessage"
import { SkeletonSuspense } from "@components/common/skeletonSuspense"

export default function NotFound() {
  return (
    <SkeletonSuspense>
      <NotFoundMessage />
    </SkeletonSuspense>
  )
}
