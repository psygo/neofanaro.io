import { WithReactChildren } from "@types"

import { Main } from "@components/common/main"
import { SkeletonSuspense } from "@components/common/skeletonSuspense"

import { TeacherTabs } from "./teacherTabs"

export default function TeacherLayout({
  children,
}: WithReactChildren) {
  return (
    <Main wide>
      <SkeletonSuspense>
        <div className="flex flex-col gap-3">
          <TeacherTabs />
          {children}
        </div>
      </SkeletonSuspense>
    </Main>
  )
}
