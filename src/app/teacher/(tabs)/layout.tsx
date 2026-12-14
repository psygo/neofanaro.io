import { WithReactChildren } from "@types"

import { TeacherTabs } from "../teacherTabs"

// Only the actual teacher tabs (Teaching, League) get this nav —
// /teacher/products lives outside this route group so it doesn't.
export default function TeacherTabsLayout({
  children,
}: WithReactChildren) {
  return (
    <>
      <TeacherTabs />
      {children}
    </>
  )
}
