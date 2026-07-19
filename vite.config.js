import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readdirSync, rmSync } from 'node:fs'
import { relative, resolve } from 'node:path'

const productionOnlySourceAssets = [
  'images/ui/Gemini_Generated_Image_luj5ymluj5ymluj5.png',
  'images/ui/shopeefood-logo.png',
  'images/ui/zalo.png',
  'kapi-avatar.png',
  'logo.jpg',
]

function pruneProductionSourceAssets() {
  return {
    name: 'prune-production-source-assets',
    apply: 'build',
    closeBundle() {
      const distRoot = resolve('dist')

      for (const asset of productionOnlySourceAssets) {
        const target = resolve(distRoot, asset)
        const targetFromDist = relative(distRoot, target)

        if (targetFromDist.startsWith('..')) {
          throw new Error(`Refusing to remove asset outside dist: ${target}`)
        }

        rmSync(target, { force: true, recursive: true })
      }

      // Menu cards use the generated JPG files at runtime. Remove only the
      // legacy source images copied beside that folder, not `generated/`.
      const menuRoot = resolve(distRoot, 'images/menu')

      for (const entry of readdirSync(menuRoot, { withFileTypes: true })) {
        if (entry.isFile()) {
          rmSync(resolve(menuRoot, entry.name), { force: true })
        }
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  // Keep Vite's normal public directory in development so fonts and images are
  // always available. Heavy editable sources are removed from production only.
  plugins: [react(), pruneProductionSourceAssets()],
  build: {
    cssCodeSplit: true,
    reportCompressedSize: true,
    target: 'es2022',
  },
})
