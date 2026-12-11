import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  publicDir: 'src/styles',
  external: ['react', 'react-dom', '@zodiacs/core', 'class-variance-authority'],
})
