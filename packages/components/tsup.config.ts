import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts', 'src/button.tsx', 'src/input.tsx', 'src/label.tsx'],
  format: ['esm', 'cjs'],
  dts: true,
  splitting: true,
  sourcemap: true,
  clean: true,
  external: ['react', 'react-dom', '@zodiacs/core', '@zodiacs/theme'],
})
