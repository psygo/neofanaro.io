import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        // Wildcarded since the store id (the subdomain) could
        // change if the Blob store is ever recreated.
        hostname: "*.public.blob.vercel-storage.com",
      },
    ],
  },
}

export default nextConfig
