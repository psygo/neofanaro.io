import { WithReactChildren } from "@types"

import { Main } from "@components/common/main"
import { CpiSuspense } from "@components/common/cpiSuspense"

// The Teaching/League tabs nav lives in the (tabs) route group's own
// layout, not here, so /teacher/products doesn't show it.
export default function TeacherLayout({
  children,
}: WithReactChildren) {
  return (
    <Main>
      <CpiSuspense>{children}</CpiSuspense>
    </Main>
  )
}
