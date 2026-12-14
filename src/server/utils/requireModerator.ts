import { getCurrentPlayer } from "@server/auth/session"

// Shared by every admin product action — returns the signed-in
// moderator, or undefined once the caller should bail out with its
// own "not authorized" shape (a discriminated return instead of
// throwing, since each caller's error shape differs: some return
// `{errorCode}`, others `null`).
export async function requireModerator() {
  const player = await getCurrentPlayer()
  return player?.moderator ? player : undefined
}
