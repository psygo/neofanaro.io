import { NextResponse } from "next/server"
import {
  handleUpload,
  type HandleUploadBody,
} from "@vercel/blob/client"

import { getCurrentPlayer } from "@server/auth/session"

// Issues short-lived client tokens for direct browser-to-Blob uploads
// (product images and digital product files from /teacher/products),
// bypassing the server action body-size limit entirely. Only
// moderators may upload — checked here, not just hidden in the UI.
export async function POST(
  request: Request,
): Promise<NextResponse> {
  const body = (await request.json()) as HandleUploadBody

  try {
    const jsonResponse = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async () => {
        const player = await getCurrentPlayer()
        if (!player?.moderator) {
          throw new Error("Not authorized")
        }
        return {
          allowedContentTypes: [
            "image/*",
            "application/pdf",
            "application/zip",
            "application/epub+zip",
          ],
          addRandomSuffix: true,
        }
      },
    })

    return NextResponse.json(jsonResponse)
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 400 },
    )
  }
}
