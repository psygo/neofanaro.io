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
        <TeacherTabs />
        {children}
      </SkeletonSuspense>
    </Main>
  )
}
