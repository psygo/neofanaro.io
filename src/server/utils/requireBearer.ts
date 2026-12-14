import { NextResponse } from "next/server"

// Shared by every route meant to be called only by us (a script, or
// Vercel Cron, each passing a secret only they know) rather than by
// visitors — returns a 401 response to return immediately, or
// undefined once the header checks out.
export function requireBearer(
  request: Request,
  secret: string | undefined,
): NextResponse | undefined {
  const authHeader = request.headers.get("authorization")
  if (authHeader !== `Bearer ${secret}`) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 },
    )
  }
}
