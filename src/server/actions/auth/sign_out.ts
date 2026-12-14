"use server"

import { destroySession } from "@server/auth/session"

// Deliberately doesn't call redirect() here: that throws a special
// control-flow signal meant for a <form>'s own submission handling,
// which this isn't (SignOutButton calls it directly from
// startTransition) — it surfaces as a real error in the browser
// console even though the redirect still works. The caller navigates
// instead, once this resolves.
export async function sign_out() {
  await destroySession()
}
