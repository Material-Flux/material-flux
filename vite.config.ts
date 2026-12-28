import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import pkg from './package.json' with { type: 'json' }

const sha = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7)

export default defineConfig({
  plugins: [react()],
  define: { __APP_VERSION__: JSON.stringify(pkg.version + (sha ? `+${sha}` : '')) },
})
