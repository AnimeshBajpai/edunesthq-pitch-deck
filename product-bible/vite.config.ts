import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import mdx from '@mdx-js/rollup'
import path from 'node:path'

const base = process.env.GITHUB_PAGES === 'true'
  ? '/edunesthq-pitch-deck/product-bible/'
  : '/'

const mdxPlugin = mdx({ providerImportSource: '@mdx-js/react' })
const mdxTransform = mdxPlugin.transform

export default defineConfig({
  base,
  plugins: [
    {
      ...mdxPlugin,
      enforce: 'pre',
      // Skip files requested with `?raw` so import.meta.glob(..., { query: '?raw' })
      // returns the actual raw string instead of a compiled MDX component.
      transform(code, id, options) {
        if (id.includes('?raw')) return null
        return (mdxTransform as any).call(this, code, id, options)
      },
    },
    react(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
