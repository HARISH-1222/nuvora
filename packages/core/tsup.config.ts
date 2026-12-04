import { writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { defineConfig } from 'tsup'

const requireBuildOutput = createRequire(resolve('package.json'))

export default defineConfig({
  entry: ['src/index.ts', 'src/tokens.ts', 'src/theme.ts', 'src/generate-css.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  splitting: true,
  sourcemap: true,
  clean: true,
  external: ['react', 'react-dom'],
  async onSuccess() {
    const generator = requireBuildOutput.resolve('./dist/generate-css.js')
    // A watch rebuild needs the newly bundled token values.
    delete requireBuildOutput.cache[generator]
    const { stylesheet } = requireBuildOutput(generator)
    await writeFile('dist/styles.css', stylesheet)
  },
})
