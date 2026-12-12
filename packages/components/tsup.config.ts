import { defineConfig } from 'tsup'

export default defineConfig({
  entry: [
    'src/index.ts',
    'src/button.tsx',
    'src/input.tsx',
    'src/label.tsx',
    'src/radio-group.tsx',
    'src/selectable-card.tsx',
    'src/slider.tsx',
    'src/switch.tsx',
    'src/dialog.tsx',
  ],
  format: ['esm', 'cjs'],
  dts: true,
  splitting: true,
  sourcemap: true,
  clean: true,
  external: ['react', 'react-dom', '@nuvora/core', '@nuvora/theme'],
})
