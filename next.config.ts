import createMDX from '@next/mdx'
import type { NextConfig } from 'next'

// No static export: the Dictionary renders rare Words on demand with ISR (docs/adr/0004-isr-on-vercel.md).
const nextConfig: NextConfig = {}

// The Guide prose is MDX in content/guide/.
export default createMDX()(nextConfig)
