import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts', 'src/button.tsx'],
  format: ['esm', 'cjs'],
  dts: true,
  splitting: true,
  sourcemap: true,
  clean: true,
  external: ['react', 'react-dom', '@zodiacs/core', '@zodiacs/theme'],
})
