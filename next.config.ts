import type { NextConfig } from 'next'

// Static export only: no server, no API routes (docs/adr/0001-nextjs-static-export.md).
const nextConfig: NextConfig = {
  output: 'export',
}

export default nextConfig
