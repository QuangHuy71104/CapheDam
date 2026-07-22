import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { rmSync } from 'node:fs'
import { relative, resolve } from 'node:path'

function excludeRemoteAssetsFromBuild() {
  return {
    name: 'exclude-remote-assets-from-build',
    apply: 'build',
    closeBundle() {
      const distRoot = resolve('dist')
      const remoteAssetsCopy = resolve(distRoot, 'images')
      const targetFromDist = relative(distRoot, remoteAssetsCopy)

      if (targetFromDist.startsWith('..')) {
        throw new Error(`Refusing to remove asset copy outside dist: ${remoteAssetsCopy}`)
      }

      rmSync(remoteAssetsCopy, { force: true, recursive: true })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  // Keep Vite's normal public directory in development so fonts and images are
  // always available. Heavy editable sources are removed from production only.
  plugins: [react(), excludeRemoteAssetsFromBuild()],
  build: {
    cssCodeSplit: true,
    reportCompressedSize: true,
    target: 'es2022',
  },
})
