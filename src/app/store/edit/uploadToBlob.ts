import { upload } from "@vercel/blob/client"

// Uploads directly from the browser to Vercel Blob (not through a
// server action, which has a much smaller request body limit) via
// the token issued by /api/blob/upload.
export async function uploadToBlob(
  file: File,
  pathPrefix: string,
): Promise<{ url: string; fileName: string }> {
  const blob = await upload(
    `${pathPrefix}/${file.name}`,
    file,
    {
      access: "public",
      handleUploadUrl: "/api/blob/upload",
    },
  )
  return { url: blob.url, fileName: file.name }
}
