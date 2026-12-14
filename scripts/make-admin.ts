// Grants (or revokes) moderator/admin access for an existing account.
// Usage:
//   npx tsx scripts/make-admin.ts <email>
//   npx tsx scripts/make-admin.ts <email> --revoke

import { eq } from "drizzle-orm"

import { db, players } from "@db"

const [email] = process.argv.slice(2)
const revoke = process.argv.includes("--revoke")

if (!email) {
  console.error(
    "Usage: npx tsx scripts/make-admin.ts <email> [--revoke]",
  )
  process.exit(1)
}

async function main() {
  const [player] = await db
    .update(players)
    .set({ moderator: !revoke })
    .where(eq(players.email, email))
    .returning({ id: players.id, nick: players.nick })

  if (!player) {
    console.error(`No account found for "${email}"`)
    process.exit(1)
  }

  console.log(
    `${revoke ? "Revoked" : "Granted"} moderator access for "${player.nick}" (id ${player.id}).`,
  )
}

main()
