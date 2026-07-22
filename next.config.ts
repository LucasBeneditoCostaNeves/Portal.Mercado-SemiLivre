import type { NextConfig } from 'next'

function apiRemotePattern() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL
  if (!apiUrl) return null

  const { protocol, hostname, port } = new URL(apiUrl)
  return {
    protocol: protocol.replace(':', '') as 'http' | 'https',
    hostname,
    port,
    pathname: '/uploads/**' as const,
  }
}

const apiPattern = apiRemotePattern()

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.dummyjson.com',
      },
      ...(apiPattern ? [apiPattern] : []),
    ],
  },
}

export default nextConfig
