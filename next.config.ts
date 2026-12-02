import createMDX from '@next/mdx'
import type { NextConfig } from 'next'

// No static export: the Dictionary renders rare Words on demand with ISR (docs/adr/0004-isr-on-vercel.md).
const nextConfig: NextConfig = {}

// The Guide prose and the Grammar Patterns are MDX in content/. A Grammar Pattern keeps its fields in YAML frontmatter, which the page must not render.
export default createMDX({ options: { remarkPlugins: ['remark-frontmatter'] } })(nextConfig)
