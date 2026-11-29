import { defineConfig } from 'tsup'

export default defineConfig({
  entry: [
    'src/index.ts',
    'src/button.ts',
    'src/input.ts',
    'src/dialog.ts',
    'src/select.ts',
    'src/tabs.ts',
    'src/card.ts'
  ],
  format: ['esm', 'cjs'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  external: ['react', 'react-dom', '@zodiacs/core', '@zodiacs/theme'],
})